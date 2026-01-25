import { Frame } from 'react-native-vision-camera';
import { scanOCR } from 'vision-camera-ocr';
import { log } from './logger';
import { SHC_FIELD_SYNONYMS } from './validators';

export interface OCRResult {
  text: string;
  confidence: number;
}

export interface ParsedSHCField {
  key: string;
  value: number | string;
  unit?: string;
  confidence: number;
  rawText: string;
}

export interface SHCParseResult {
  fields: ParsedSHCField[];
  rawText: string;
  confidence: number;
}

/**
 * Perform OCR on captured image
 */
export async function performOCR(frame: Frame): Promise<OCRResult | null> {
  try {
    log.info('Starting OCR processing');
    
    const result = await scanOCR(frame);
    
    if (!result || !result.result) {
      log.warn('OCR returned no results');
      return null;
    }

    // Combine all text blocks
    const combinedText = result.result.blocks
      .map(block => 
        block.lines
          .map(line => 
            line.elements.map(element => element.text).join(' ')
          )
          .join('\n')
      )
      .join('\n');

    // Calculate average confidence - simplified since confidence might not be available
    const allElements = result.result.blocks.flatMap(block =>
      block.lines.flatMap(line => line.elements)
    );
    
    // Use a default confidence since element confidence may not be available
    const averageConfidence = 0.8;

    log.info('OCR completed successfully', {
      textLength: combinedText.length,
      confidence: averageConfidence,
      blocksFound: result.result.blocks.length,
    });

    return {
      text: combinedText,
      confidence: averageConfidence,
    };

  } catch (error) {
    log.error('OCR processing failed', error as Error);
    return null;
  }
}

/**
 * Parse OCR text to extract SHC fields
 */
export function parseSHCFromText(ocrText: string): SHCParseResult {
  log.info('Parsing SHC data from OCR text', { textLength: ocrText.length });

  const fields: ParsedSHCField[] = [];
  const lines = ocrText.split('\n');
  
  // Patterns for extracting field-value pairs
  const patterns = [
    // Pattern: "Field: Value Unit" or "Field Value Unit"
    /([^:]+?)[:=\s]+([0-9]+\.?[0-9]*)\s*([a-zA-Z%\/]+)?/gi,
    // Pattern: "Value Unit Field" (reverse order)
    /([0-9]+\.?[0-9]*)\s*([a-zA-Z%\/]+)?\s+([a-zA-Z\s]+)/gi,
  ];

  for (const line of lines) {
    const cleanLine = line.trim();
    if (!cleanLine) continue;

    // Try each pattern
    for (const pattern of patterns) {
      pattern.lastIndex = 0; // Reset regex
      const matches = pattern.exec(cleanLine);
      
      if (matches) {
        const [fullMatch, part1, part2, part3] = matches;
        
        // Try to identify field name and value
        let fieldName = '';
        let value = '';
        let unit = '';
        
        // Pattern 1: field:value unit
        if (isNaN(Number(part1)) && !isNaN(Number(part2))) {
          fieldName = part1.trim();
          value = part2.trim();
          unit = part3?.trim() || '';
        }
        // Pattern 2: value unit field (less reliable)
        else if (!isNaN(Number(part1)) && isNaN(Number(part3))) {
          fieldName = part3.trim();
          value = part1.trim();
          unit = part2?.trim() || '';
        }

        if (fieldName && value) {
          const standardizedField = standardizeFieldName(fieldName);
          if (standardizedField) {
            // Convert value to number if possible
            const numericValue = parseFloat(value);
            const finalValue = isNaN(numericValue) ? value : numericValue;

            fields.push({
              key: standardizedField,
              value: finalValue,
              unit: unit || getExpectedUnit(standardizedField),
              confidence: 0.8, // Base confidence for pattern matching
              rawText: fullMatch,
            });

            log.debug('Extracted SHC field', {
              key: standardizedField,
              value: finalValue,
              unit,
              rawText: fullMatch,
            });
          }
        }
      }
    }
  }

  // Remove duplicates, keeping highest confidence
  const uniqueFields = removeDuplicateFields(fields);

  // Calculate overall confidence
  const overallConfidence = uniqueFields.length > 0
    ? uniqueFields.reduce((sum, field) => sum + field.confidence, 0) / uniqueFields.length
    : 0;

  log.info('SHC parsing completed', {
    fieldsExtracted: uniqueFields.length,
    overallConfidence,
  });

  return {
    fields: uniqueFields,
    rawText: ocrText,
    confidence: overallConfidence,
  };
}

/**
 * Standardize field names using synonym mapping
 */
function standardizeFieldName(rawFieldName: string): string | null {
  const cleanName = rawFieldName.toLowerCase().trim();
  
  // Direct lookup
  for (const [standardName, synonyms] of Object.entries(SHC_FIELD_SYNONYMS)) {
    if (synonyms.some(synonym => cleanName.includes(synonym.toLowerCase()))) {
      return standardName;
    }
  }

  // Fuzzy matching for common variations
  const fuzzyMatches: Record<string, string[]> = {
    pH: ['ph', 'p.h', 'hydrogen'],
    EC: ['ec', 'e.c', 'conductivity', 'salinity'],
    OC: ['carbon', 'organic', 'oc', 'o.c'],
    N: ['nitrogen', 'nitrate', 'n'],
    P: ['phosphorus', 'phosphate', 'p'],
    K: ['potassium', 'potash', 'k'],
  };

  for (const [standardName, patterns] of Object.entries(fuzzyMatches)) {
    for (const pattern of patterns) {
      if (cleanName.includes(pattern)) {
        return standardName;
      }
    }
  }

  return null;
}

/**
 * Get expected unit for a standardized field
 */
function getExpectedUnit(fieldName: string): string {
  const units: Record<string, string> = {
    pH: '',
    EC: 'dS/m',
    OC: '%',
    N: 'kg/ha',
    P: 'kg/ha',
    K: 'kg/ha',
    S: 'kg/ha',
    Zn: 'ppm',
    Fe: 'ppm',
    Cu: 'ppm',
    Mn: 'ppm',
    B: 'ppm',
    Ca: 'ppm',
    Mg: 'ppm',
    CEC: 'cmol/kg',
  };

  return units[fieldName] || '';
}

/**
 * Remove duplicate fields, keeping the one with highest confidence
 */
function removeDuplicateFields(fields: ParsedSHCField[]): ParsedSHCField[] {
  const fieldMap = new Map<string, ParsedSHCField>();

  for (const field of fields) {
    const existing = fieldMap.get(field.key);
    if (!existing || field.confidence > existing.confidence) {
      fieldMap.set(field.key, field);
    }
  }

  return Array.from(fieldMap.values());
}

/**
 * Validate and clean parsed SHC values
 */
export function validateSHCValues(fields: ParsedSHCField[]): ParsedSHCField[] {
  return fields.map(field => {
    let cleanedField = { ...field };

    // Value range validation
    switch (field.key) {
      case 'pH':
        if (typeof field.value === 'number') {
          cleanedField.value = Math.max(0, Math.min(14, field.value));
        }
        break;
      case 'EC':
        if (typeof field.value === 'number' && field.value < 0) {
          cleanedField.value = 0;
        }
        break;
      case 'OC':
        if (typeof field.value === 'number') {
          cleanedField.value = Math.max(0, Math.min(100, field.value));
        }
        break;
      // Add more validation rules as needed
    }

    // Confidence adjustment based on value reasonableness
    if (typeof field.value === 'number') {
      if (field.key === 'pH' && (field.value < 3 || field.value > 12)) {
        cleanedField.confidence *= 0.7; // Reduce confidence for extreme pH values
      }
      if (field.key === 'OC' && field.value > 50) {
        cleanedField.confidence *= 0.8; // Reduce confidence for very high organic carbon
      }
    }

    return cleanedField;
  });
}

/**
 * Convert parsed fields to record format for storage
 */
export function fieldsToRecord(fields: ParsedSHCField[]): Record<string, string | number> {
  const record: Record<string, string | number> = {};
  
  for (const field of fields) {
    record[field.key] = field.value;
    if (field.unit) {
      record[`${field.key}_unit`] = field.unit;
    }
  }

  return record;
}

/**
 * Get field display name with unit
 */
export function getFieldDisplayName(key: string, unit?: string): string {
  const displayNames: Record<string, string> = {
    pH: 'pH',
    EC: 'Electrical Conductivity',
    OC: 'Organic Carbon',
    N: 'Nitrogen',
    P: 'Phosphorus',
    K: 'Potassium',
    S: 'Sulfur',
    Zn: 'Zinc',
    Fe: 'Iron',
    Cu: 'Copper',
    Mn: 'Manganese',
    B: 'Boron',
    Ca: 'Calcium',
    Mg: 'Magnesium',
    CEC: 'Cation Exchange Capacity',
  };

  const displayName = displayNames[key] || key;
  return unit ? `${displayName} (${unit})` : displayName;
}
import { theme } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { useAgriStore } from '../store/agriStore';
import { aiAnalytics } from '../utils/aiAnalytics';
import { logger } from '../utils/logger';

const screenWidth = Dimensions.get('window').width;

interface AnalyticsScreenProps {
  navigation: any;
}

const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({ navigation }) => {
  const { selectedCrop } = useAgriStore();
  const [loading, setLoading] = useState(false);
  const [yieldPrediction, setYieldPrediction] = useState<any>(null);
  const [irrigationData, setIrrigationData] = useState<any>(null);
  const [pestRisk, setPestRisk] = useState<any>(null);
  const [marketInsights, setMarketInsights] = useState<any>(null);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'predictions' | 'optimization' | 'market'>('overview');

  useEffect(() => {
    loadAnalytics();
  }, [selectedCrop]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Mock field data
      const fieldData = [
        { id: '1', ndvi: 0.75, soilMoisture: 65, temperature: 24, humidity: 60, timestamp: Date.now() },
        { id: '2', ndvi: 0.72, soilMoisture: 62, temperature: 25, humidity: 62, timestamp: Date.now() },
        { id: '3', ndvi: 0.78, soilMoisture: 68, temperature: 23, humidity: 58, timestamp: Date.now() },
      ];

      // Mock weather data
      const weatherData = [
        { temperature: 24, humidity: 60, precipitation: 5, windSpeed: 12, timestamp: Date.now() },
        { temperature: 25, humidity: 62, precipitation: 0, windSpeed: 10, timestamp: Date.now() },
        { temperature: 26, humidity: 65, precipitation: 8, windSpeed: 15, timestamp: Date.now() },
      ];

      const [prediction, irrigation, pest, market] = await Promise.all([
        aiAnalytics.generateCropPrediction(fieldData, weatherData),
        aiAnalytics.optimizeIrrigation(fieldData[0], weatherData),
        aiAnalytics.assessPestRisk(fieldData[0], weatherData),
        aiAnalytics.generateMarketInsights(selectedCrop || 'Corn'),
      ]);

      setYieldPrediction(prediction);
      setIrrigationData(irrigation);
      setPestRisk(pest);
      setMarketInsights(market);
    } catch (error) {
      logger.error('Failed to load analytics', error as Error);
      Alert.alert('Error', 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const renderOverviewTab = () => (
    <ScrollView style={styles.tabContent}>
      {yieldPrediction && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="trending-up" size={24} color={theme.colors.primary} />
            <Text style={styles.cardTitle}>Yield Prediction</Text>
          </View>
          <Text style={styles.predictionValue}>{yieldPrediction.yieldPrediction} tons/acre</Text>
          <Text style={styles.confidenceText}>
            Confidence: {(yieldPrediction.confidence * 100).toFixed(0)}%
          </Text>
          
          <View style={styles.factorsContainer}>
            {Object.entries(yieldPrediction.factors).map(([key, value]) => (
              <View key={key} style={styles.factorItem}>
                <Text style={styles.factorLabel}>{key.charAt(0).toUpperCase() + key.slice(1)}</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${Number(value)}%` as any }]} />
                </View>
                <Text style={styles.factorValue}>{Number(value)}%</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {pestRisk && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="bug" size={24} color={theme.colors.warningText} />
            <Text style={styles.cardTitle}>Pest Risk Assessment</Text>
          </View>
          <View style={[styles.riskBadge, { backgroundColor: getRiskColor(pestRisk.riskLevel) }]}>
            <Text style={styles.riskText}>{pestRisk.riskLevel} Risk</Text>
          </View>
          
          {pestRisk.pests.map((pest: any, index: number) => (
            <View key={index} style={styles.pestItem}>
              <Text style={styles.pestName}>{pest.name}</Text>
              <Text style={styles.pestProbability}>
                Probability: {(pest.probability * 100).toFixed(0)}%
              </Text>
            </View>
          ))}
        </View>
      )}

      {irrigationData && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="water" size={24} color={theme.colors.primary} />
            <Text style={styles.cardTitle}>Irrigation Recommendation</Text>
          </View>
          <View style={styles.irrigationStatus}>
            <Text style={[styles.irrigationAction, { color: irrigationData.shouldIrrigate ? theme.colors.success : theme.colors.darkText }]}>
              {irrigationData.shouldIrrigate ? 'Irrigate Recommended' : 'No Irrigation Needed'}
            </Text>
            {irrigationData.shouldIrrigate && (
              <>
                <Text style={styles.irrigationDetail}>
                  Optimal Time: {irrigationData.optimalTime}
                </Text>
                <Text style={styles.irrigationDetail}>
                  Duration: {irrigationData.duration} minutes
                </Text>
                <Text style={styles.irrigationDetail}>
                  Water Amount: {irrigationData.waterAmount} liters
                </Text>
              </>
            )}
            <Text style={styles.reasoningText}>{irrigationData.reasoning}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );

  const renderPredictionsTab = () => (
    <ScrollView style={styles.tabContent}>
      {yieldPrediction && (
        <>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Yield Factors Analysis</Text>
            <PieChart
              data={Object.entries(yieldPrediction.factors).map(([key, value], index) => ({
                name: key.charAt(0).toUpperCase() + key.slice(1),
                population: value as number,
                color: getPieChartColor(index),
                legendFontColor: theme.colors.darkText,
                legendFontSize: 12,
              }))}
              width={screenWidth - 40}
              height={220}
              chartConfig={{
                backgroundColor: theme.colors.cardBg,
                backgroundGradientFrom: theme.colors.cardBg,
                backgroundGradientTo: theme.colors.cardBg,
                color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Recommendations</Text>
            {yieldPrediction.recommendations.map((rec: string, index: number) => (
              <View key={index} style={styles.recommendationItem}>
                <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
                <Text style={styles.recommendationText}>{rec}</Text>
              </View>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );

  const renderOptimizationTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Optimization Trends</Text>
        <LineChart
          data={{
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
              {
                data: [65, 68, 70, 67, 72, 75, 73],
                color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
                strokeWidth: 3,
              },
            ],
          }}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            backgroundColor: theme.colors.cardBg,
            backgroundGradientFrom: theme.colors.cardBg,
            backgroundGradientTo: theme.colors.cardBg,
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '6',
              strokeWidth: '2',
              stroke: theme.colors.primary,
            },
          }}
          bezier
          style={{
            marginVertical: 8,
            borderRadius: 16,
          }}
        />
        <Text style={styles.chartLabel}>Soil Moisture Levels (%)</Text>
      </View>

      {pestRisk && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Prevention Measures</Text>
          {pestRisk.preventionMeasures.map((measure: string, index: number) => (
            <View key={index} style={styles.measureItem}>
              <Ionicons name="shield-checkmark" size={20} color={theme.colors.primary} />
              <Text style={styles.measureText}>{measure}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );

  const renderMarketTab = () => (
    <ScrollView style={styles.tabContent}>
      {marketInsights && (
        <>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="trending-up" size={24} color={theme.colors.success} />
              <Text style={styles.cardTitle}>Current Market Price</Text>
            </View>
            <Text style={styles.priceValue}>${marketInsights.currentPrice}/bushel</Text>
            <Text style={[styles.priceChange, { 
              color: marketInsights.priceChange >= 0 ? theme.colors.success : theme.colors.error 
            }]}>
              {marketInsights.priceChange >= 0 ? '+' : ''}{marketInsights.priceChange.toFixed(2)}%
            </Text>
            <Text style={styles.sellRecommendation}>
              Optimal sell time: {marketInsights.optimalSellTime}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Price Projections</Text>
            <BarChart
              data={{
                labels: ['Current', '1 Week', '1 Month', '3 Months'],
                datasets: [{
                  data: [
                    marketInsights.currentPrice,
                    marketInsights.priceProjection.week1,
                    marketInsights.priceProjection.month1,
                    marketInsights.priceProjection.month3,
                  ],
                }],
              }}
              width={screenWidth - 40}
              height={220}
              yAxisLabel="$"
              yAxisSuffix=""
              chartConfig={{
                backgroundColor: theme.colors.cardBg,
                backgroundGradientFrom: theme.colors.cardBg,
                backgroundGradientTo: theme.colors.cardBg,
                decimalPlaces: 2,
                color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: {
                  borderRadius: 16,
                },
              }}
              style={{
                marginVertical: 8,
                borderRadius: 16,
              }}
            />
          </View>
        </>
      )}
    </ScrollView>
  );

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Low': return theme.colors.success;
      case 'Medium': return theme.colors.warningText;
      case 'High': return theme.colors.error;
      case 'Critical': return '#d32f2f';
      default: return theme.colors.darkText;
    }
  };

  const getPieChartColor = (index: number) => {
    const colors = [theme.colors.primary, theme.colors.success, theme.colors.warningText, theme.colors.accent];
    return colors[index % colors.length];
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Loading AI Analytics...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Analytics</Text>
        <TouchableOpacity onPress={loadAnalytics}>
          <Ionicons name="refresh" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        {[
          { key: 'overview', label: 'Overview', icon: 'analytics' },
          { key: 'predictions', label: 'Predictions', icon: 'trending-up' },
          { key: 'optimization', label: 'Optimization', icon: 'settings' },
          { key: 'market', label: 'Market', icon: 'cash' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, selectedTab === tab.key && styles.activeTab]}
            onPress={() => setSelectedTab(tab.key as any)}
          >
            <Ionicons 
              name={tab.icon as any} 
              size={20} 
              color={selectedTab === tab.key ? theme.colors.primary : theme.colors.mediumGray} 
            />
            <Text style={[styles.tabLabel, selectedTab === tab.key && styles.activeTabLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedTab === 'overview' && renderOverviewTab()}
      {selectedTab === 'predictions' && renderPredictionsTab()}
      {selectedTab === 'optimization' && renderOptimizationTab()}
      {selectedTab === 'market' && renderMarketTab()}
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.appBg,
  },
  loadingText: {
    marginTop: 10,
    color: theme.colors.darkText,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: theme.colors.cardBg,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.darkText,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.cardBg,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
  },
  tabLabel: {
    fontSize: 12,
    color: theme.colors.mediumGray,
    marginTop: 4,
  },
  activeTabLabel: {
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  tabContent: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: theme.colors.cardBg,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.darkText,
    marginLeft: 10,
  },
  predictionValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
    marginVertical: 10,
  },
  confidenceText: {
    fontSize: 14,
    color: theme.colors.mediumGray,
    textAlign: 'center',
    marginBottom: 20,
  },
  factorsContainer: {
    marginTop: 10,
  },
  factorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  factorLabel: {
    fontSize: 14,
    color: theme.colors.darkText,
    width: 80,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.divider,
    borderRadius: 4,
    marginHorizontal: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  factorValue: {
    fontSize: 14,
    color: theme.colors.darkText,
    width: 40,
    textAlign: 'right',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  riskText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  pestItem: {
    backgroundColor: theme.colors.appBg,
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  pestName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.darkText,
  },
  pestProbability: {
    fontSize: 14,
    color: theme.colors.mediumGray,
  },
  irrigationStatus: {
    alignItems: 'center',
  },
  irrigationAction: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  irrigationDetail: {
    fontSize: 14,
    color: theme.colors.darkText,
    marginBottom: 5,
  },
  reasoningText: {
    fontSize: 14,
    color: theme.colors.mediumGray,
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  recommendationText: {
    fontSize: 14,
    color: theme.colors.darkText,
    marginLeft: 10,
    flex: 1,
  },
  chartLabel: {
    textAlign: 'center',
    color: theme.colors.mediumGray,
    fontSize: 12,
    marginTop: 5,
  },
  measureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  measureText: {
    fontSize: 14,
    color: theme.colors.darkText,
    marginLeft: 10,
    flex: 1,
  },
  priceValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
    marginVertical: 10,
  },
  priceChange: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  sellRecommendation: {
    fontSize: 14,
    color: theme.colors.mediumGray,
    textAlign: 'center',
    fontStyle: 'italic',
  },
} as const;

export default AnalyticsScreen;
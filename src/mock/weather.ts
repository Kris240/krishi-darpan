export const weatherData = {
  current: {
    location: 'Patiala, Punjab',
    temperature: 28,
    condition: 'sunny',
    icon: 'sunny',
  },
  hourly: [
    { time: '6 AM', temp: 22 },
    { time: '9 AM', temp: 25 },
    { time: '12 PM', temp: 28 },
    { time: '3 PM', temp: 30 },
    { time: '6 PM', temp: 27 },
    { time: '9 PM', temp: 24 },
  ],
  forecast: [
    { day: 'Today', high: 30, low: 22, condition: 'sunny', icon: 'sunny' },
    { day: 'Tomorrow', high: 29, low: 21, condition: 'partly-cloudy', icon: 'partly-sunny' },
    { day: 'Wed', high: 27, low: 20, condition: 'cloudy', icon: 'cloudy' },
    { day: 'Thu', high: 25, low: 18, condition: 'rainy', icon: 'rainy' },
    { day: 'Fri', high: 28, low: 19, condition: 'sunny', icon: 'sunny' },
    { day: 'Sat', high: 31, low: 23, condition: 'sunny', icon: 'sunny' },
    { day: 'Sun', high: 29, low: 22, condition: 'partly-cloudy', icon: 'partly-sunny' },
  ],
  sprayWindows: {
    morning: { time: '5:30 - 8:30 AM', status: 'optimal' as const },
    evening: { time: '6:00 - 8:00 PM', status: 'good' as const },
  },
  riskBands: {
    heat: 'Medium' as const,
    rain: 'Low' as const,
    pest: 'Low' as const,
  },
};
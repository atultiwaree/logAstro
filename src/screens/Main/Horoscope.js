import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { SafeScreen } from '@/components/templates';
import { useTheme } from '@/theme';
import zodiacData from '@/data/index';
import { LinearGradient } from 'react-native-linear-gradient';
import {
  setSelectedZodiac,
  setHoroscopeData,
  setLoading,
} from '@/store/slices/horoscopeSlice';
import { useNavigation } from '@react-navigation/native';
import { Paths } from '@/navigation/paths';

const API_KEY = 'tAJW/H/5Fo5j25fK/iaqOw==AKAqpwPZGJTHF56k';

const fetchHoroscope = async (sign) => {
  const res = await fetch(
    `https://api.api-ninjas.com/v1/horoscope?zodiac=${sign}`,
    {
      headers: { 'X-Api-Key': API_KEY },
    },
  );

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(`API Error ${res.status}: ${errorData}`);
  }

  return res.json();
};

const Horoscope = () => {
  const dispatch = useDispatch();
  const { selectedZodiac, horoscopeData, loading } = useSelector(
    (state) => state.horoscope,
  );

  const { fonts, gutters, layout } = useTheme();

  useEffect(() => {
    if (selectedZodiac) {
      console.log('Persisted zodiac loaded:', selectedZodiac.name);
    }
  }, []);

  const navigation = useNavigation();

  const handleZodiacPress = async (item) => {
    dispatch(setSelectedZodiac(item));
    dispatch(setLoading(true));

    try {
      const data = await fetchHoroscope(item.name.toLowerCase());
      dispatch(setHoroscopeData(data));
    } catch (error) {
      console.error('Error fetching horoscope:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.card,
        selectedZodiac?.id === item.id && {
          borderColor: '#4B0082',
          borderWidth: 2,
        },
      ]}
      onPress={() => handleZodiacPress(item)}
    >
      <Text style={styles.sign}>{item.sign}</Text>
      <View style={styles.separator} />
      <Text style={styles.name}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeScreen>
      <ScrollView>
        <View
          style={[
            layout.justifyCenter,
            layout.itemsCenter,
            gutters.marginTop_80,
          ]}
        >
          <Text style={[fonts.size_32, styles.headerText]}>
            {!horoscopeData ? '#Choose zodiac sign' : '#it_says'}
          </Text>

          {!loading && horoscopeData && selectedZodiac && (
            <LinearGradient
              colors={['#FFDEE9', '#B5FFFC']}
              style={styles.horoscopeCard}
            >
              <Text style={styles.bigSign}>{selectedZodiac.sign}</Text>
              <Text
                style={[
                  fonts.alignCenter,
                  fonts.bold,
                  fonts.purple500,
                  fonts.size_16,
                ]}
              >
                {selectedZodiac.name} Horoscope
              </Text>
              <Text style={styles.horoscopeDate}>{horoscopeData.date}</Text>
              <Text style={styles.horoscopeText}>
                {horoscopeData.horoscope}
              </Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.btn, styles.primaryBtn]}
                  onPress={() => navigation.navigate(Paths.Journal)}
                >
                  <Text style={styles.btnText}>Add Journal</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.btn, styles.secondaryBtn]}
                  onPress={() => navigation.navigate(Paths.JournalListScreen)}
                >
                  <Text style={[styles.btnText, styles.secondaryBtnText]}>
                    See Journals
                  </Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          )}

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#4B0082" />
              <Text
                style={[
                  fonts.alignCenter,
                  fonts.bold,
                  fonts.purple500,
                  fonts.size_16,
                  gutters.marginTop_10,
                ]}
              >
                Getting {selectedZodiac?.name} details...
              </Text>
            </View>
          )}

          <FlatList
            data={zodiacData}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            numColumns={2}
            contentContainerStyle={styles.flatListContent}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default Horoscope;

const styles = StyleSheet.create({
  card: {
    // flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingVertical: 12,
    // paddingHorizontal : 40,
    width: 140,
    margin: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sign: {
    fontSize: 50,
    marginBottom: 10,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#ccc',
  },
  name: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 5,
  },
  headerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4B0082', // deep purple, stylish
    textAlign: 'center',
    marginBottom: 20,
    textDecorationLine: 'underline',
  },
  horoscopeCard: {
    marginTop: 20,
    padding: 20,

    borderColor: '#4B0082',

    backgroundColor: '#f9f9f9',
  },
  bigSign: {
    fontSize: 60,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4B0082',
  },
  horoscopeDate: {
    textAlign: 'center',
    color: '#666',
    marginVertical: 10,
    fontSize: 14,
    fontWeight: 800,
  },
  horoscopeText: {
    fontSize: 16,
    color: '#1e1e1e',
    lineHeight: 22,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  primaryBtn: {
    backgroundColor: '#4B0082', // Indigo
  },
  secondaryBtn: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#4B0082',
  },
  btnText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#fff',
  },
  secondaryBtnText: {
    color: '#4B0082',
  },
});

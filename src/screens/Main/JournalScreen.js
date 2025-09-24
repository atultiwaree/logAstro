import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { saveEntry } from '@/store/slices/journalSlice';
import dayjs from 'dayjs';
import { LinearGradient } from 'react-native-linear-gradient';

export default function JournalScreen() {
  const today = dayjs().format('YYYY-MM-DD');

  const dispatch = useDispatch();
  const { selectedZodiac } = useSelector((state) => state.horoscope);
  const savedText = useSelector((state) => state.journal.entries[today] || '');

  const [text, setText] = useState(savedText);
  const [savedAnim] = useState(new Animated.Value(0)); 
  const typingTimer = useRef(null); 

  useEffect(() => {
    setText(savedText);
  }, [savedText]);

  const triggerSaveFeedback = () => {
    Animated.sequence([
      Animated.timing(savedAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(800),
      Animated.timing(savedAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Explicit save but
  // Ton
  const handleSave = () => {
    dispatch(saveEntry({ date: today, text }));
    triggerSaveFeedback();
  };

  //  debounce auto save :))))
  useEffect(() => {
    if (typingTimer.current) clearTimeout(typingTimer.current);

    if (text !== savedText) {
      typingTimer.current = setTimeout(() => {
        dispatch(saveEntry({ date: today, text }));
        triggerSaveFeedback();
      }, 1000); 
    }
    return () => clearTimeout(typingTimer.current);
  }, [text]);

  return (
    <View style={styles.container}>


      <Text style={styles.title}>#My_Reflextion</Text>


      <LinearGradient colors={['#FFDEE9', '#B5FFFC']} style={styles.headerCard}>
        <Text style={styles.date}>{today}</Text>
        {selectedZodiac && (
          <Text style={styles.zodiac}>
            {selectedZodiac.sign} • {selectedZodiac.name}
          </Text>
        )}
      </LinearGradient>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Write your journal entry..."
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save Journal</Text>
        <Animated.View
          style={[
            styles.checkmark,
            { opacity: savedAnim, transform: [{ scale: savedAnim }] },
          ]}
        >
          <Text style={styles.checkmarkText}>✓</Text>
        </Animated.View>
      </TouchableOpacity>

      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>#Writing_tips</Text>
        <Text style={styles.tip}>
          • Reflect on how the horoscope matched your day
        </Text>
        <Text style={styles.tip}>• Note moments of gratitude or growth</Text>
        <Text style={styles.tip}>• Set intentions for tomorrow</Text>
        <Text style={styles.tip}>• Be honest and authentic</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  headerCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
    title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#4B0082',
    textAlign: 'center',
    textDecorationLine : 'underline'
  },
  date: { fontSize: 18, fontWeight: 'bold', color: '#4B0082' },
  zodiac: { fontSize: 16, marginTop: 4, color: '#4B0082' },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    height: 180,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  saveBtn: {
    backgroundColor: '#4B0082',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  checkmark: {
    marginLeft: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: { color: '#4B0082', fontWeight: 'bold' },
  tipsContainer: { marginTop: 24 },
  tipsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  tip: { fontSize: 14, color: '#555', marginBottom: 4 },
});

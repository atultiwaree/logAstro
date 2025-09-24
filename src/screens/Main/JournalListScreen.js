import { Paths } from '@/navigation/paths';
import React from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';

export default function JournalListScreen({ navigation }) {
  const entries = useSelector((state) => state.journal.entries);

  const data = Object.keys(entries).map((date) => ({
    date,
    text: entries[date],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>#Journal_Entries</Text>

      <FlatList
        data={data.sort((a, b) => (a.date < b.date ? 1 : -1))}
        keyExtractor={(item) => item.date}
        ListEmptyComponent={
          <Text style={styles.empty}>No journal entries yet.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <Text style={styles.date}>{item.date}</Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(Paths.Journal, { date: item.date })
                }
              >
                <Text style={styles.edit}>Edit</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.entryText}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#4B0082',
    textAlign: 'center',
    textDecorationLine : 'underline'
  },
  empty: {
    textAlign: 'center',
    color: '#777',
    marginTop: 32,
    fontSize: 16,
  },
  entryCard: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#F9F9FF',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  date: { fontWeight: 'bold', color: '#4B0082', fontSize: 16 },
  edit: { color: '#4B0082', fontWeight: '600' },
  entryText: { fontSize: 14, color: '#333', lineHeight: 20 },
});

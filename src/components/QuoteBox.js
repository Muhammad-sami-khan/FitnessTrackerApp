import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import palette from '../theme/colors';

const backupLines = [
  { q: "Sweat is just fat crying.", a: "Unknown" },
  { q: "Training gives us an outlet for suppressed energies and conquers fear.", a: "Arnold Schwarzenegger" },
  { q: "You don't have to be great to start, but you have to start to be great.", a: "Zig Ziglar" },
];

const MotivationCard = () => {
  const [quoteText, setQuoteText] = useState(null);
  const [authorName, setAuthorName] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [usedBackup, setUsedBackup] = useState(false);

  const pickBackup = () => {
    const idx = Math.floor(Math.random() * backupLines.length);
    setQuoteText(backupLines[idx].q);
    setAuthorName(backupLines[idx].a);
    setUsedBackup(true);
  };

  const fetchInspiration = async () => {
    setIsFetching(true);
    setUsedBackup(false);
    try {
      const res = await fetch('https://zenquotes.io/api/random');
      if (!res.ok) throw new Error('bad_response');
      const data = await res.json();
      setQuoteText(data[0].q);
      setAuthorName(data[0].a);
    } catch (_) {
      pickBackup();
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => { fetchInspiration(); }, []);

  return (
    <View style={sheet.container}>
      <Text style={sheet.heading}>💬 Today's Fuel</Text>
      <View style={sheet.card}>
        {isFetching ? (
          <ActivityIndicator color={palette.brandSoft} size="small" />
        ) : (
          <>
            <Text style={sheet.quoteBody}>"{quoteText}"</Text>
            <Text style={sheet.byline}>
              — {authorName}{usedBackup ? '  (saved)' : ''}
            </Text>
          </>
        )}
      </View>
      <TouchableOpacity
        style={sheet.refreshTap}
        onPress={fetchInspiration}
        disabled={isFetching}
        activeOpacity={0.7}
      >
        <Text style={sheet.refreshLabel}>↻  Fresh Quote</Text>
      </TouchableOpacity>
    </View>
  );
};

const sheet = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  heading: {
    color: palette.textDim,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: palette.card,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: palette.brandSoft,
    minHeight: 70,
    justifyContent: 'center',
  },
  quoteBody: {
    color: palette.textBright,
    fontSize: 14,
    lineHeight: 21,
    fontStyle: 'italic',
  },
  byline: {
    color: palette.textFaint,
    fontSize: 12,
    marginTop: 8,
    textAlign: 'right',
  },
  refreshTap: {
    alignSelf: 'flex-end',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: palette.cardAlt,
  },
  refreshLabel: {
    color: palette.brandSoft,
    fontSize: 12,
    fontWeight: '600',
  },
});

export default MotivationCard;

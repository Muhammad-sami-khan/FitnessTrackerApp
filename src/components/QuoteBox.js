import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import colors from '../theme/colors';

// Fetches a random motivational quote from zenquotes.io (free, no API key needed)
// I added a refresh button so users can keep tapping for new ones

const QuoteBox = () => {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [quoteAuthor, setQuoteAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchFailed, setFetchFailed] = useState(false);

  // some fallback quotes in case the API is down or there's no internet
  const offlineQuotes = [
    { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
    { q: "Push yourself because no one else is going to do it for you.", a: "Unknown" },
    { q: "Your body can stand almost anything. It's your mind you have to convince.", a: "Unknown" },
  ];

  const grabNewQuote = async () => {
    setLoading(true);
    setFetchFailed(false);

    try {
      // zenquotes has a CORS issue on web, works fine on device / expo go
      const response = await fetch('https://zenquotes.io/api/random');

      if (!response.ok) {
        throw new Error('API returned non-OK status');
      }

      const result = await response.json();
      setCurrentQuote(result[0].q);
      setQuoteAuthor(result[0].a);

    } catch (err) {
      // if fetch fails just pick a random offline one - no crash
      console.log('Quote fetch failed, using offline backup:', err.message);
      const randomPick = offlineQuotes[Math.floor(Math.random() * offlineQuotes.length)];
      setCurrentQuote(randomPick.q);
      setQuoteAuthor(randomPick.a);
      setFetchFailed(true);
    }

    setLoading(false);
  };

  // load a quote when the component first mounts
  useEffect(() => {
    grabNewQuote();
  }, []);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionLabel}>💬 Daily Motivation</Text>

      <View style={styles.quoteCard}>
        {loading ? (
          <ActivityIndicator color={colors.accentLight} size="small" />
        ) : (
          <>
            <Text style={styles.quoteText}>
              "{currentQuote}"
            </Text>
            <Text style={styles.authorText}>
              — {quoteAuthor}
              {fetchFailed ? ' (offline)' : ''}
            </Text>
          </>
        )}
      </View>

      <TouchableOpacity
        style={styles.refreshBtn}
        onPress={grabNewQuote}
        disabled={loading}
        activeOpacity={0.7}
      >
        <Text style={styles.refreshBtnText}>↻  New Quote</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 12,
  },
  sectionLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  quoteCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: colors.accentLight,
    minHeight: 70,
    justifyContent: 'center',
  },
  quoteText: {
    color: colors.textPrimary,
    fontSize: 14,
    lineHeight: 21,
    fontStyle: 'italic',
  },
  authorText: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 8,
    textAlign: 'right',
  },
  refreshBtn: {
    alignSelf: 'flex-end',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt,
  },
  refreshBtnText: {
    color: colors.accentLight,
    fontSize: 12,
    fontWeight: '600',
  },
});

export default QuoteBox;

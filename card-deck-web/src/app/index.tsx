import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type CardData = {
  id: string;
  symbol: string;
  color: string;
};

const INITIAL_CARDS: CardData[] = [
  { id: 'spades', symbol: '♠', color: '#222222' },
  { id: 'hearts', symbol: '♥', color: '#c0392b' },
  { id: 'clubs', symbol: '♣', color: '#222222' },
  { id: 'diamonds', symbol: '♦', color: '#c0392b' },
];

const SWIPE_THRESHOLD = 120;
const OFFSCREEN_DISTANCE = 500;

type DeckCardProps = {
  card: CardData;
  index: number;
  total: number;
  onSwipeComplete: (id: string) => void;
};

function DeckCard({ card, index, total, onSwipeComplete }: DeckCardProps) {
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const isTop = index === 0;

  // Завдання 2: коли карта перемістилась під низ колоди, плавно повертаємо її на місце
  useEffect(() => {
    if (index === total - 1 && (x.value !== 0 || y.value !== 0)) {
      x.value = withTiming(0, { duration: 300 });
      y.value = withTiming(0, { duration: 300 });
    }
  }, [index, total, x, y]);

  const panGesture = Gesture.Pan()
    .enabled(isTop)
    .onUpdate((event) => {
      x.value = event.translationX;
      y.value = event.translationY;
    })
    .onEnd((event) => {
      const distance = Math.hypot(event.translationX, event.translationY);

      if (distance < SWIPE_THRESHOLD) {
        // Невелике переміщення — повертаємо карту назад
        x.value = withSpring(0);
        y.value = withSpring(0);
      } else {
        // Велике переміщення — карта вилітає за межі екрану
        const angle = Math.atan2(event.translationY, event.translationX);
        const targetX = Math.cos(angle) * OFFSCREEN_DISTANCE;
        const targetY = Math.sin(angle) * OFFSCREEN_DISTANCE;

        y.value = withTiming(targetY, { duration: 250 });
        x.value = withTiming(targetX, { duration: 250 }, (finished) => {
          if (finished) {
            runOnJS(onSwipeComplete)(card.id);
          }
        });
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const scale = 1 - index * 0.015;
    const stackOffset = index * 2;
    const rotate = `${x.value / 20}deg`;

    return {
      zIndex: total - index,
      transform: [
        { translateX: x.value },
        { translateY: y.value + stackOffset },
        { rotate },
        { scale },
      ],
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Text style={[styles.symbol, { color: card.color }]}>{card.symbol}</Text>
      </Animated.View>
    </GestureDetector>
  );
}

export default function IndexScreen() {
  const [cards, setCards] = useState<CardData[]>(INITIAL_CARDS);

  const handleSwipeComplete = (swipedId: string) => {
    setCards((prev) => {
      const swipedCard = prev.find((c) => c.id === swipedId);
      if (!swipedCard) return prev;
      return [...prev.filter((c) => c.id !== swipedId), swipedCard];
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.deck}>
        {cards.map((card, index) => (
          <DeckCard
            key={card.id}
            card={card}
            index={index}
            total={cards.length}
            onSwipeComplete={handleSwipeComplete}
          />
        ))}
      </View>
      <Text style={styles.hint}>Потягніть верхню карту вбік</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b93232',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deck: {
    width: 240,
    height: 340,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    width: 240,
    height: 340,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dcdcdc',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  symbol: {
    fontSize: 72,
  },
  hint: {
    marginTop: 32,
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 16,
  },
});

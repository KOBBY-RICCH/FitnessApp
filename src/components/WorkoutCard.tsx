import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WorkoutCardProps {
  image: string;
  title: string;
  duration: string;
  calories: number;
  onPress: () => void;
}

export default function WorkoutCard({
  image,
  title,
  duration,
  calories,
  onPress,
}: WorkoutCardProps) {
  const [isFavourite, setIsFavourite] = useState(false);

  const toggleFavourite = (event: GestureResponderEvent) => {
    event.stopPropagation();
    setIsFavourite((previous) => !previous);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode="cover"
        />

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={toggleFavourite}
        >
          <Ionicons
            name={isFavourite ? 'heart' : 'heart-outline'}
            size={23}
            color={isFavourite ? '#FF5A76' : '#333'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Ionicons
              name="time-outline"
              size={17}
              color="#777"
            />

            <Text style={styles.detailText}>
              {duration}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Ionicons
              name="flame-outline"
              size={17}
              color="#FF5A76"
            />

            <Text style={styles.detailText}>
              {calories} kcal
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  imageContainer: {
    height: 190,
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoContainer: {
    padding: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3B1D25',
    marginBottom: 10,
  },

  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },

  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  detailText: {
    fontSize: 14,
    color: '#777',
  },
});
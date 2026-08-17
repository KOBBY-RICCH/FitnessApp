import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';

interface Workout {
  id: string;
  title: string;
  duration: string;
  calories: number;
  category: string;
  image: string;
}

export default function WorkoutDetails() {
  const { workout } = useLocalSearchParams<{
    workout: string;
  }>();

  const selectedWorkout: Workout = JSON.parse(workout);

  const [completed, setCompleted] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#3B1D25"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Workout Details
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* Workout Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: selectedWorkout.image }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Workout Information */}
        <View style={styles.content}>
          <Text style={styles.title}>
            {selectedWorkout.title}
          </Text>

          {/* Duration and Calories */}
          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="time-outline"
                  size={22}
                  color="#FF5A76"
                />
              </View>

              <View>
                <Text style={styles.infoLabel}>
                  Duration
                </Text>

                <Text style={styles.infoValue}>
                  {selectedWorkout.duration}
                </Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="flame-outline"
                  size={22}
                  color="#FF5A76"
                />
              </View>

              <View>
                <Text style={styles.infoLabel}>
                  Calories
                </Text>

                <Text style={styles.infoValue}>
                  {selectedWorkout.calories} kcal
                </Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.descriptionTitle}>
            About this workout
          </Text>

          <Text style={styles.description}>
            This {selectedWorkout.category.toLowerCase()} workout
            is designed to help improve your fitness, strength,
            and endurance. Follow each exercise at your own pace
            and stay consistent with your training.
          </Text>

          {/* Start / Completed Button */}
          <TouchableOpacity
            style={[
              styles.startButton,
              completed && styles.completedButton,
            ]}
            onPress={() => setCompleted(!completed)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={
                completed
                  ? 'checkmark-circle'
                  : 'play-circle'
              }
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.buttonText}>
              {completed ? 'Completed' : 'Start Workout'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F5F6',
  },

  container: {
    flex: 1,
  },

  header: {
    height: 75,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B1D25',
  },

  headerSpacer: {
    width: 45,
  },

  imageContainer: {
    marginHorizontal: 20,
    height: 300,
    borderRadius: 25,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#3B1D25',
    marginBottom: 22,
  },

  infoRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },

  infoBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF0F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B1D25',
  },

  descriptionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3B1D25',
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#777',
    marginBottom: 35,
  },

  startButton: {
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FF5A76',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 30,
  },

  completedButton: {
    backgroundColor: '#3B1D25',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
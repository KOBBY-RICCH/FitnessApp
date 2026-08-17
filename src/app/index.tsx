import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import WorkoutCard from '../components/WorkoutCard';

interface Workout {
  id: string;
  title: string;
  duration: string;
  calories: number;
  category: string;
  image: string;
}

const workouts: Workout[] = [
  {
    id: '1',
    title: 'Full Body Workout',
    duration: '30 min',
    calories: 350,
    category: 'Gym',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    title: 'Strength Training',
    duration: '45 min',
    calories: 420,
    category: 'Gym',
    image:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    title: 'Morning Yoga',
    duration: '25 min',
    calories: 180,
    category: 'Yoga',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '4',
    title: 'Cardio Burn',
    duration: '35 min',
    calories: 390,
    category: 'Cardio',
    image:
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '5',
    title: 'Abs Workout',
    duration: '20 min',
    calories: 250,
    category: 'Gym',
    image:
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '6',
    title: 'Stretch & Relax',
    duration: '15 min',
    calories: 120,
    category: 'Yoga',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  },
];

export default function HomeScreen() {
  const openWorkout = (workout: Workout) => {
    router.push({
      pathname: '/workout-details',
      params: {
        workout: JSON.stringify(workout),
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.smallText}>
              Welcome back
            </Text>

            <Text style={styles.headerTitle}>
              Find Your Workout
            </Text>
          </View>

          <TouchableOpacity style={styles.notification}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#3B1D25"
            />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoryContainer}>
          <TouchableOpacity style={styles.activeCategory}>
            <Text style={styles.activeCategoryText}>
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>
            <Text style={styles.categoryText}>
              Gym
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>
            <Text style={styles.categoryText}>
              Yoga
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>
            <Text style={styles.categoryText}>
              Cardio
            </Text>
          </TouchableOpacity>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Popular Workouts
          </Text>

          <Text style={styles.workoutCount}>
            {workouts.length} workouts
          </Text>
        </View>

        {/* Workout Cards */}
        <View style={styles.cardsContainer}>
          {workouts.map((workout) => (
            <WorkoutCard
              key={workout.id}
              image={workout.image}
              title={workout.title}
              duration={workout.duration}
              calories={workout.calories}
              onPress={() => openWorkout(workout)}
            />
          ))}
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
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 25,
  },

  smallText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 5,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3B1D25',
  },

  notification: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryContainer: {
    flexDirection: 'row',
    marginBottom: 28,
    gap: 10,
  },

  activeCategory: {
    backgroundColor: '#FF5A76',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 25,
  },

  activeCategoryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  category: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 25,
  },

  categoryText: {
    color: '#777',
    fontSize: 14,
    fontWeight: '600',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#3B1D25',
  },

  workoutCount: {
    fontSize: 13,
    color: '#888',
  },

  cardsContainer: {
    paddingBottom: 30,
  },
});
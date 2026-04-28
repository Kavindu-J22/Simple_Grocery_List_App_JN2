import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert, RefreshControl } from 'react-native';
import { useAuth } from '../context/AuthContext';
import client from '../api/client';
import { Plus, Trash2, CheckCircle, Circle, Filter, LogOut, Edit2 } from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';

const CATEGORIES = ['All', 'Fruit', 'Vegetable', 'Meat', 'Dairy', 'Bakery', 'Household', 'Snacks', 'Other'];

const HomeScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { logout, user } = useAuth();

  const fetchItems = async () => {
    try {
      const response = await client.get('/grocery');
      setItems(response.data.data);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to fetch items');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchItems();
    }, [])
  );

  const togglePurchased = async (item) => {
    try {
      const response = await client.put(`/grocery/${item._id}`, {
        isPurchased: !item.isPurchased
      });
      setItems(items.map(i => i._id === item._id ? response.data.data : i));
    } catch (error) {
      Alert.alert('Error', 'Failed to update item');
    }
  };

  const deleteItem = async (id) => {
    try {
      await client.delete(`/grocery/${id}`);
      setItems(items.filter(i => i._id !== id));
    } catch (error) {
      Alert.alert('Error', 'Failed to delete item');
    }
  };

  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  const renderItem = ({ item }) => (
    <View style={[styles.itemCard, item.isPurchased && styles.purchasedCard]}>
      <TouchableOpacity 
        style={styles.itemCheck} 
        onPress={() => togglePurchased(item)}
      >
        {item.isPurchased ? (
          <CheckCircle size={24} color="#10B981" />
        ) : (
          <Circle size={24} color="#666" />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.itemInfo} 
        onPress={() => navigation.navigate('AddItem', { item })}
      >
        <View style={styles.textContainer}>
          <Text style={[styles.itemName, item.isPurchased && styles.purchasedText]}>
            {item.name}
          </Text>
          <Text style={styles.itemDetails}>
            {item.quantity} • {item.category}
          </Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => navigation.navigate('AddItem', { item })}
        >
          <Edit2 size={20} color="#2563EB" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => Alert.alert(
            'Delete Item',
            'Are you sure you want to remove this item?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => deleteItem(item._id) }
            ]
          )}
        >
          <Trash2 size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name.split(' ')[0]}!</Text>
          <Text style={styles.subtitle}>Your grocery list</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <LogOut size={20} color="#666" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterSection}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[
                styles.categoryChip, 
                selectedCategory === item && styles.selectedCategoryChip
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[
                styles.categoryChipText,
                selectedCategory === item && styles.selectedCategoryChipText
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.filterList}
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2563EB" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={filteredItems}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchItems} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No items found</Text>
              <Text style={styles.emptySubtext}>Tap the + button to add some!</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => navigation.navigate('AddItem')}
      >
        <Plus size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FBFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFF',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  logoutButton: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  filterSection: {
    backgroundColor: '#FFF',
    paddingBottom: 12,
  },
  filterList: {
    paddingHorizontal: 20,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedCategoryChip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  categoryChipText: {
    color: '#4B5563',
    fontWeight: '600',
  },
  selectedCategoryChipText: {
    color: '#FFF',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  purchasedCard: {
    opacity: 0.7,
    backgroundColor: '#F9FAFB',
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textContainer: {
    marginLeft: 12,
  },
  itemName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  purchasedText: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  itemDetails: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  itemCheck: {
    padding: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    backgroundColor: '#2563EB',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  emptySubtext: {
    fontSize: 15,
    color: '#666',
    marginTop: 8,
  },
});

export default HomeScreen;

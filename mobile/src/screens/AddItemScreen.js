import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import client from '../api/client';
import { ChevronLeft, Save, ShoppingBag, Package, List } from 'lucide-react-native';

const CATEGORIES = ['Fruit', 'Vegetable', 'Meat', 'Dairy', 'Bakery', 'Household', 'Snacks', 'Other'];

const AddItemScreen = ({ navigation, route }) => {
  const editItem = route.params?.item;
  
  const [name, setName] = useState(editItem?.name || '');
  const [quantity, setQuantity] = useState(editItem?.quantity || '');
  const [category, setCategory] = useState(editItem?.category || 'Other');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setQuantity(editItem.quantity);
      setCategory(editItem.category);
    }
  }, [editItem]);

  const handleSave = async () => {
    if (!name || !quantity) {
      Alert.alert('Error', 'Please fill in name and quantity');
      return;
    }

    setLoading(true);
    try {
      if (editItem) {
        // Update existing item
        await client.put(`/grocery/${editItem._id}`, {
          name,
          quantity,
          category
        });
      } else {
        // Create new item
        await client.post('/grocery', {
          name,
          quantity,
          category
        });
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', `Failed to ${editItem ? 'update' : 'save'} item`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>{editItem ? 'Edit Item' : 'Add New Item'}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Item Name</Text>
          <View style={styles.inputContainer}>
            <ShoppingBag size={20} color="#666" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. Organic Bananas"
              value={name}
              onChangeText={setName}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.inputContainer}>
            <Package size={20} color="#666" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. 1kg or 2 packs"
              value={quantity}
              onChangeText={setQuantity}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.pickerContainer}>
            <List size={20} color="#666" style={styles.icon} />
            <Picker
              selectedValue={category}
              onValueChange={(itemValue) => setCategory(itemValue)}
              style={styles.picker}
            >
              {CATEGORIES.map((cat) => (
                <Picker.Item key={cat} label={cat} value={cat} />
              ))}
            </Picker>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Save size={20} color="#fff" style={{ marginRight: 10 }} />
              <Text style={styles.saveButtonText}>{editItem ? 'Update Item' : 'Add to List'}</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  form: {
    padding: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4B5563',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    height: 56,
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    height: 56,
    overflow: 'hidden',
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
  },
  picker: {
    flex: 1,
    marginLeft: -8,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default AddItemScreen;

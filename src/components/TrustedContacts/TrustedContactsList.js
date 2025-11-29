import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const MAX_CONTACTS = 5;

const TrustedContactsList = ({ contacts, onAddContact, onEditContact, onDeleteContact }) => {
  const handleAddContact = () => {
    if (contacts.length >= MAX_CONTACTS) {
      Alert.alert('Limit Reached', `You can add up to ${MAX_CONTACTS} trusted contacts only.`);
      return;
    }
    onAddContact();
  };

  const renderContactItem = ({ item }) => (
    <View style={styles.contactItem}>
      <View style={styles.contactInfo}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.relation}>{item.relation}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          onPress={() => onEditContact(item)}
          style={styles.editButton}
          accessibilityLabel={`Edit contact ${item.name}`}
        >
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Delete Contact',
              `Are you sure you want to delete ${item.name}?`,
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => onDeleteContact(item.id) },
              ],
              { cancelable: true }
            )
          }
          style={styles.deleteButton}
          accessibilityLabel={`Delete contact ${item.name}`}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={renderContactItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No trusted contacts added yet.</Text>}
        accessibilityLabel="Trusted contacts list"
      />
      <TouchableOpacity
        onPress={handleAddContact}
        style={styles.addButton}
        accessibilityLabel="Add trusted contact"
      >
        <Text style={styles.addButtonText}>Add Contact</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TrustedContactsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  contactItem: {
    backgroundColor: '#f4f4f8',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactInfo: {
    flexShrink: 1,
  },
  name: {
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 4,
    color: '#222',
  },
  relation: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  phone: {
    fontSize: 14,
    color: '#666',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#6200ee',
    borderRadius: 4,
  },
  editText: {
    color: '#fff',
    fontWeight: '600',
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#b00020',
    borderRadius: 4,
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#03dac6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 'auto',
  },
  addButtonText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
    fontSize: 16,
  },
});

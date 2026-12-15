import React, { createContext, useContext, useState } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Add to CreatContext
const CartContext = createContext();

// 2. Create Products
// Stores all products in the shopping cart.
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [saving, setSaving] = useState(false);

  // Udate a new product without removing existing ones. 
  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);

    setSaving(true);
    setTimeout(() => setSaving(false), 1000);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, saving }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 3. Shop Screen const
const ShopScreen = () => {
  const { addToCart, cart, saving } = useContext(CartContext);

  const products = [
    { id: '1', name: 'T-Shirt', price: 250 },
    { id: '2', name: 'Pants', price: 400 },
    { id: '2', name: 'Shoes', price: 800 },
    { id: '3', name: 'Bag', price: 500 }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Shop</Text>

      <Text>Cart Items: {cart.length}</Text>

      {saving && <Text>Saving...</Text>}

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>Price: ₱{item.price}</Text>

            <Button
              title="Add to Cart"
              onPress={() => addToCart(item)}
            />
          </View>
        )}
      />
    </View>
  );
};

// 4. Saving cart Screen
const CartScreen = () => {
  const { cart, saving } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      {saving && <Text>Saving...</Text>}

      {cart.length === 0 ? (
        <Text>Your cart is empty!</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => item.id + index}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text>{item.name}</Text>
                <Text>₱{item.price}</Text>
              </View>
            )}
          />

          <Text style={styles.total}>
            Total: ₱{total}
          </Text>
        </>
      )}
    </View>
  );
};

// ngadi an sa create tab navigation
const Tab = createBottomTabNavigator();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="Shop"
          component={ShopScreen}
        />

        <Tab.Screen
          name="Cart"
          component={CartScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

// 6. Main App Function
export default function App() {
  return (
    <CartProvider>
      <AppNavigation />
    </CartProvider>
  );
}

// 7. Styles Sheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15
  },
  card: {
    backgroundColor: '#eeeeee',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15
  }
});

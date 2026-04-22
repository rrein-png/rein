import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function HomeScreen() {

  const handleOrder = () => {
    Alert.alert("Order Confirmed ☕", "Your coffee will be ready soon!");
  };

  const handlePromo = () => {
    Alert.alert("Promo 🎉", "Buy 1 Take 1 Latte today!");
  };

  const handleContact = () => {
    Alert.alert("Contact Us", "Call: 0912-345-6789");
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>Brew Haven ☕</Text>

      {/* Search */}
      <TextInput
        placeholder="Search your favorite coffee..."
        style={styles.input}
      />

      {/* Featured Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔥 Featured Drink</Text>
        <Text style={styles.cardText}>Caramel Macchiato - ₱150</Text>
        <TouchableOpacity style={styles.smallBtn} onPress={handlePromo}>
          <Text style={styles.smallBtnText}>View Promo</Text>
        </TouchableOpacity>
      </View>

      {/* Menu */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu Categories</Text>
        <Text>☕ Espresso</Text>
        <Text>🥛 Latte</Text>
        <Text>🍫 Mocha</Text>
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Info</Text>
        <Text>📍 Cagayan de Oro</Text>
        <Text>📞 0912-345-6789</Text>
      </View>

      {/* Buttons */}
      <TouchableOpacity style={styles.button} onPress={handleOrder}>
        <Text style={styles.buttonText}>Order Now</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={handleContact}>
        <Text style={styles.buttonText}>Contact Us</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3e5d8',
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#4e342e',
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#6d4c41',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  cardText: {
    color: '#fff',
    marginVertical: 5,
  },

  smallBtn: {
    backgroundColor: '#a1887f',
    padding: 8,
    borderRadius: 8,
    marginTop: 5,
    alignItems: 'center',
  },

  smallBtnText: {
    color: '#fff',
  },

  section: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  button: {
    backgroundColor: '#3e2723',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },

  buttonSecondary: {
    backgroundColor: '#8d6e63',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
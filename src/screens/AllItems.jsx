import { StyleSheet, Text, View, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const AllItems = ({data}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.HeadingContainer}>
        <Text style={styles.HeadingText}>Items</Text>
        <Text style={styles.HeadingText}>Quantity</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
         <View style={[styles.itemContainer, {backgroundColor : item.stock < 20 ? '#FFCCCC' : '#D7F6BF'}]}>
           <Text style={styles.itemText}>{item.name}</Text>
           <Text style={styles.itemText}>{item.stock} {item.unit}</Text>
         </View>
        )}
        contentContainerStyle = {styles.listContainer}
        />
    </SafeAreaView>
  )
}

export default AllItems

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  HeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
    marginHorizontal: 32,
  },
  HeadingText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 8,
  },
  listContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  itemText: {
    fontSize: 15,
    fontWeight: 'bold',
  }
})
import { StyleSheet, Text, View, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React, { useState } from 'react'
import AllItems from './AllItems'
import Create from './Create'



const HomeScreen = () => {
  const [view, setView] = useState(0)
  const [data, setData] = useState([
  {id: 1, name: 'Wheat', stock: 5, unit: 'kg'},
  {id: 2, name: 'Rice', stock: 15, unit: 'kg'},
  {id: 3, name: 'Basmati Rice', stock: 25, unit: 'kg'},
  {id: 4, name: 'Pulse', stock: 50, unit: 'kg'},
  {id: 5, name: 'Corn', stock: 19, unit: 'kg'},
])
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>DashBoard</Text>
      <View style={styles.buttonContainer}>
        <Pressable style= {[styles.button,view === 0 ? {backgroundColor:'green'} : null]}  onPress = {() => setView(0)}>
          <Text style={[styles.buttonText, view === 0 ? {color: 'white'} : null]}>All Items</Text>
        </Pressable>
        <Pressable style= {[styles.button,view === 1 ? {backgroundColor:'green'} : null]} onPress = {() => setView(1)}>
          <Text style={[styles.buttonText, view === 1 ? {color: 'white'} : null]}>Low Stock</Text>
        </Pressable>
        <Pressable style= {[styles.button,view === 2 ? {backgroundColor:'green'} : null]} onPress = {() => setView(2)}>
          <Text style={[styles.buttonText, view === 2 ? {color: 'white'} : null]}>Create</Text>
        </Pressable>
      </View>

      {view === 0 && <AllItems data={data}/>}
      {view === 1 && <AllItems data={data.filter(item => item.stock < 20)}/>}
      {view === 2 && <Create data={data} setData={setData}/>}

    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    width: '100%',
    height: '100%',
    padding: "4%",
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 12,
    marginHorizontal: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-start',
    marginHorizontal: 15,
  },
  button: {
    padding: '2%',
    borderColor: "green",
    borderRadius: 50,
    borderWidth: 0.8,
    paddingHorizontal: 10,
    paddingVertical: 3.5,
  },
  buttonText: {
    fontSize: 14,
    color: "green",
  }
})
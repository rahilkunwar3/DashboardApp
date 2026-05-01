import { StyleSheet, TextInput, View , Pressable, Text, FlatList} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Create = ({data, setData}) => {
    const [itemName, setItemName] = React.useState('')
    const [Stock, setStock] = React.useState('')
    const [isEdit, setIsEdit] = React.useState(false)
    const [editItemId, setEditItemId] = React.useState(null)

    const handlerAddItem = () => {
        const newItem = {
            id: Date.now(),
            name: itemName,
            stock: Stock,
            unit: 'kg',
        }
        setData([...data,newItem])
        setItemName('')
        setStock('')
        setIsEdit(false)
    }

    const deleteItemHandler = (id) => {
        setData(data.filter(item => item.id !== id))
        setIsEdit(false)
    }

    const editItemHandler = (item) => {
        setIsEdit(true)
        setItemName(item.name)
        setStock(item.stock)
        setEditItemId(item.id)
    }

    const handlerUpdateItem = () => {
        setData(data.map((item) => (
            item.id === editItemId ? {...item, name: itemName, stock: Stock}: item
        )))
        setIsEdit(false)
        setItemName('')
        setStock('')
    }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.HeadingContainer}>
        <TextInput placeholder="Enter an item name..." style = {styles.input} value={itemName} onChangeText={(item) => setItemName(item)} ></TextInput>
        <TextInput placeholder="Enter stock quantity..." style = {styles.input} value={Stock} onChangeText={(stock) => setStock(stock)} ></TextInput>
      </View>
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={() => isEdit ? handlerUpdateItem() : handlerAddItem()}>
            <Text style={styles.buttonText}>{isEdit ? "EDIT ITEM" : "ADD ITEMS IN STOCK"}</Text>
        </Pressable>
      </View>
      <View>
        <Text style={styles.allItemsText}> All Items at the stock</Text>
        <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                 <View style={[styles.itemContainer, {backgroundColor : item.stock < 20 ? '#FFCCCC' : '#D7F6BF'}]}>
                   <View style={styles.itemInfoContainer}>
                        <Text style={styles.itemTextName}>{item.name}</Text>
                        <Text style={styles.itemTextQuantity}>{item.stock} {item.unit}</Text>     
                   </View>
                    <View style={styles.EditDeleteContainer}>
                        <Pressable onPress={() => editItemHandler(item)}>
                                <Text style={styles.EditText}>Edit</Text>
                        </Pressable>
                        <Pressable onPress={() => deleteItemHandler(item.id)}>
                                <Text style={styles.DeleteText}>Delete</Text>
                        </Pressable>
                    </View>                   
                 </View>
                )}
                contentContainerStyle = {styles.listContainer}
                />
      </View>
    </SafeAreaView>
  )
}

export default Create

const styles = StyleSheet.create({
    container: {
        paddingVertical: '4%',
        marginVertical: 15,
    },
    HeadingContainer: {
        flexDirection: 'column',
        marginVertical: 10,
        marginHorizontal: 19,
        gap: 10,
    },
    input: {
        borderColor: '#D7F6BFFF',
        justifyContent: 'space-between',
        borderWidth: 1.5,
        borderRadius: 8,
        padding: 15,
    },
    buttonContainer: {
        alignItems: 'center',
        marginHorizontal: 19,
    },
    button: {
        backgroundColor: '#CABFEEFF',
        paddingVertical: 10,
        paddingHorizontal: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        width: '100%',
        maxWidth: 400,
    },
    buttonText: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
    },
    allItemsText: {
        fontSize: 15,
        fontWeight: 'bold',
        marginVertical: 22,
        marginHorizontal: 15,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        borderRadius: 8,
    },
    itemInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 10,
    },
    listContainer: {
        paddingHorizontal: 20,
        gap: 10,
    },
    itemTextName: {
        fontSize: 15,
        fontWeight: 'bold',
        marginHorizontal: 10,
        flex: 1,
    },
    itemTextQuantity: {
        fontSize: 15,
        fontWeight: 'bold',
        minWidth: 60,
    },
    EditDeleteContainer: {
        flexDirection: 'row',
        gap: 15,
        marginLeft: 10,
    },
    EditText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    DeleteText: {
        fontSize: 14,
        fontWeight: 'bold',
    }
})
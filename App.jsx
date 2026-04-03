import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, Touchable, TouchableOpacity, TouchableHighlight, Alert, TextInput, FlatList } from 'react-native'
import { SafeAreaFrameContext, SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-message'

const API_URL = "https://todos-backend-bice.vercel.app/api/todos"

const App = () => {
  const [task, setTask] = useState("")
  const [taskList, setTaskList] = useState([])

   const fetchTodos = async () => {
    try {
      const res = await fetch(API_URL)
      const data = await res.json();
      setTaskList(data)
    } catch (error) {
      console.log("Fetch Error:", error)
    }
  }
  useEffect(() => {
    fetchTodos()
  }, [])


  
  const addTask =async()=>{
    try{
      const res = await fetch(API_URL,{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({title:task})
      })
      setTask("")
      Toast.show({
  type: 'success',
  text1: 'Todo Added',
  text2: 'Your task was added successfully 👌'
});
      fetchTodos()
    }catch(error){
      console.log(error)
    }
  
    
  }
   const deleteTask = async(id) => {
    try {
      console.log(id)
      const res = await fetch(`${API_URL}/${id}`,{
        method:"DELETE"
      })
      let data =await res.json()
      Toast.show({
        type:"error",
        text1:data.message

      })
      // console.log(data)
      fetchTodos()
    } catch (error) {
      console.log(error)
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
       <Text style={styles.heading}>Type a todo</Text>
       <View style={styles.inputContainer}>
     <TextInput style={styles.input} placeholder='Enter Task' value={task} onChangeText={setTask}/>
     <TouchableOpacity style={styles.addBtn} onPress={addTask}><Text style={styles.btnText}>Add Todo</Text></TouchableOpacity>
     </View>
     {taskList.length === 0 ? <Text>No Todos Yet</Text>:
     <FlatList 
     data={taskList}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
          <Text style={styles.tastText}>{item.title}</Text>
          <TouchableOpacity onPress={() => deleteTask(item._id)} style={styles.deleteBtn}>
             <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
          </View>
        )}

     ></FlatList>
      }
     <Toast
      position="top"
  topOffset={10}
     />
    </SafeAreaView>
    
  )
}

export default App

const styles = StyleSheet.create({
  container:{
   flex:1,
   backgroundColor:"#f5f5f5",
   padding:15
  },
  heading:{
fontSize:22,
fontWeight:"bold",
marginBottom:10,
textAlign:"center",
color:"#333"
  }
  ,
  inputContainer:{
flexDirection:"row",
marginBottom:15
  },
  input:{
    flex:1,
    backgroundColor:"#fff",
    padding:10,
    borderRadius:8,
    borderWidth:1,
    borderColor:"#ddd"
  },
  addBtn:{
    backgroundColor:"#4CAF50",
    paddingHorizontal:15,
    justifyContent:"center",
    marginLeft:10,
    borderRadius:8
  },
  btnText:{
    color:"#fff",
    fontWeight:"bold"
  },
  card:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:8,
    marginBottom:10,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    elevation:1
  },
  tastText:{
    fontSize:16,
    color:"#333",
    flex:1
  },
  deleteBtn:{
    backgroundColor:"#ff4d40",
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:8,
  },
  deleteText:{
    fontSize:12,
    color:"#fff"
  }

})



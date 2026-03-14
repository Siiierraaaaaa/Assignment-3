import './App.css'
import './component/Listcomponent'

function App() {

const items = ['Apples', 'Bananas', 'Cherries']; 

 
  return (
  <div> 

     <h1>My Grocery List</h1> 
     <list items={items}/>

     {/* Add your List component here */} 

   </div> 
     
  )
}

export default App

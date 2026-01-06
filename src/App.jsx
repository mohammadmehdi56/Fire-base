import './App.css'
import { getDatabase, ref, set } from 'firebase/database'
import { app } from './firebase'

const db = getDatabase(app)

function App() {

  const putdata = () => {
    set(ref(db, 'users/Ali'), {
      id: 1,
      name: "Ali",
      age: 21
    })
    .then(() => {
      console.log("Data added successfully");
    })
    .catch((error) => {
      console.error(error);
    });
  }

  return (
    <>
      <h2>Firebase React-app</h2>
      <button onClick={putdata}>Put Data</button>
    </>
  )
}

export default App

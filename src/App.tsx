import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import NameInput from "./components/NameInput";
import CardComponent from "./components/Card";

import { Container } from "@mui/material";
function App(){
  return(
    <Container maxWidth="sm">
      <Greeting name="Krishna"
      age={23}/>
      <Greeting name="Megha"/>
      <Counter/>
      <NameInput/>
      <CardComponent title="Welcome Card">
      <p>This is children content inside card</p>
      </CardComponent>
    </Container>
  );
}
export default App;
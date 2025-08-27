import logo from "./logo.svg";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import ProductList from "./Component/ProductList";
import DetailList from "./Component/DetailList";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AddProduct from "./Component/AddProduct";
import EditProduct from "./Component/EditProduct";


function App() {
	return (
		<Routes>
			<Route path="/" element={<ProductList />}></Route>
			<Route path="/detail/:id" element={<DetailList />}></Route>
      <Route path="/add" element={<AddProduct />}></Route>
      <Route path="/edit/:id" element={<EditProduct />}></Route>
		</Routes>
	);
}

export default App;

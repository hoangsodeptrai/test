import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
	const [newPrd, setNewPrd] = useState({
		title: "",
		description: "",
		price: 0,
	});
	let navigate = useNavigate();
	function handleAdd() {
		axios.post("http://localhost:3000/products", newPrd).then((alert("Thêm thành công"), navigate("/")));
	}
	return (
		<>
			<div style={{ width: "400px", marginLeft: "400px", marginTop: "200px" }}>
				<div className="mb-3">
					<label htmlFor="exampleFormControlInput1" className="form-label">
						Tên Sản Phẩm
					</label>
					<input
						type="email"
						onChange={(e) => setNewPrd({ ...newPrd, title: e.target.value })}
						className="form-control"
						id="exampleFormControlInput1"
						placeholder=""
					/>
				</div>
				<div className="mb-3">
					<label htmlFor="exampleFormControlTextarea1" className="form-label">
						Gía
					</label>
					<textarea
						onChange={(e) => setNewPrd({ ...newPrd, price: e.target.value })}
						className="form-control"
						id="exampleFormControlTextarea1"
						rows={3}
						type="Number"
						defaultValue={""}
					/>
				</div>
				<div className="mb-3">
					<label htmlFor="exampleFormControlTextarea1" className="form-label">
						Mô tả
					</label>
					<textarea
						onChange={(e) => setNewPrd({ ...newPrd, description: e.target.value })}
						className="form-control"
						id="exampleFormControlTextarea1"
						rows={3}
						defaultValue={""}
					/>
				</div>
				<button onClick={handleAdd} style={{ marginLeft: "5px" }} type="button" class="btn btn-secondary">
					Thêm
				</button>
				<button onClick={() => navigate("/")} style={{ marginLeft: "5px" }} type="button" class="btn btn-secondary">
					Trở lại
				</button>
			</div>
		</>
	);
}

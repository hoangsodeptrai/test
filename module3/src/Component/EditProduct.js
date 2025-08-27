import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
	const [newPrd, setNewPrd] = useState({
		title: "",
		description: "",
		price: 0,
	});
	let navigate = useNavigate();
	const { id } = useParams();
	useEffect(() => {
		axios.get(`http://localhost:3000/products/${id}`).then((res) => {
			setNewPrd(res.data);
		});
	}, [id]);

	function handleEdit() {
		axios.put(`http://localhost:3000/products/${id}`, newPrd).then(() => {
			alert("SỬa thành công");
			navigate("/");
		});
	}

	return (
		<>
			<div style={{ width: "400px", marginLeft: "400px", marginTop: "200px" }}>
				<div className="mb-3">
					<label htmlFor="exampleFormControlInput1" className="form-label">
						Tên Sản Phẩm
					</label>
					<input
						value={newPrd.title}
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
						value={newPrd.price}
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
						value={newPrd.description}
						onChange={(e) => setNewPrd({ ...newPrd, description: e.target.value })}
						className="form-control"
						id="exampleFormControlTextarea1"
						rows={3}
						defaultValue={""}
					/>
				</div>
				<button onClick={handleEdit} style={{ marginLeft: "5px" }} type="button" class="btn btn-secondary">
					Sửa
				</button>
                <button  onClick={()=>navigate('/')} style={{ marginLeft: "5px" }} type="button" class="btn btn-secondary">
					Trở lại
				</button>
			</div>
		</>
	);
}

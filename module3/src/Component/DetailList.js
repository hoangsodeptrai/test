import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
export default function DetailList() {
	const [prd, setPrd] = useState([]);
	const { id } = useParams();
	useEffect(() => {
		axios.get(`http://localhost:3000/products/${id}`).then((res) => {
			setPrd(res.data);
		});
	}, []);

	return (
		<>
			<div className="card" style={{ width: "20rem", marginLeft: "500px", marginTop: "200px" }}>
				<div className="card-body">
					<h5 className="card-title">Chi Tiết Sản Phẩm</h5>
					<h3 className="card-text"> Tên Sản Phẩm : {prd.title}</h3>
					<p className="card-text"> Mô tả : {prd.description}</p>
					<p className="card-text"> Giá {Number(prd.price).toLocaleString("vi-VN")}đ</p>
					<a href="/" className="btn btn-primary">
						Quay Về
					</a>
				</div>
			</div>
		</>
	);
}

import { useEffect, useState } from "react";

import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function ProductList() {
	const [product, setProduct] = useState([]);
	const { id } = useParams();
	let navigate = useNavigate();
	useEffect(() => {
		axios.get("http://localhost:3000/products").then((res) => {
			setProduct(res.data);
		});
	}, []);
	function handleDelete(prdId) {
		const confirmDelete = window.confirm("You có muốn xoá không");
		if (confirmDelete) {
			axios.delete(`http://localhost:3000/products/${prdId}`).then(() => {
				alert("xoá thành công");
				setProduct(product.filter((p) => p.id !== prdId));
			});
		}
	}
	return (
		<>
			<button onClick={() => navigate("/add")} type="button" class="btn btn-success">
				Thêm Sản Phẩm
			</button>
			<table class="table">
				<thead>
					<tr>
						<th scope="col">ID</th>
						<th scope="col">Tên</th>
						<th scope="col">Mô tả</th>
						<th scope="col">Giá</th>
						<th scope="col"></th>
					</tr>
				</thead>
				<tbody>
					{product.map((p, index) => (
						<>
							<tr>
								<th>{index}</th>
								<td>
									<Link to={`/detail/${p.id}`}>{p.title}</Link>
								</td>
								<td>{p.description}</td>
								<td>{Number(p.price).toLocaleString("vi-VN")}đ</td>
								<td>
									<button onClick={() => handleDelete(p.id)} type="button" class="btn btn-danger">
										Xoá
									</button>
									<button onClick={() => navigate(`/edit/${p.id}`)} style={{ marginLeft: "5px" }} type="button" class="btn btn-secondary">
										Sửa
									</button>
								</td>
							</tr>{" "}
						</>
					))}
				</tbody>
			</table>
		</>
	);
}

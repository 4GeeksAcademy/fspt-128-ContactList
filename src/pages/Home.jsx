import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { getContacts } from "../services/APIServices.js";
import { ContactCard } from "../components/ContactCard.jsx";

export const Home = () => {

	const [contact, setContact] = useState({
		name: "",
		phone: "",
		email: "",
		address: ""
	})
	console.log(contact);

	const [showAlert, setShowAlert] = useState(false);

	const handleInputsChange = (e) => {
		setContact({
			...contact,
			[e.target.name]: e.target.value
		})
	}

	const handleSubmit = (e) => {
		e.preventDefault();

		if (!contact.name || !contact.email || !contact.phone || !contact.address) {
			setShowAlert(true);
			setTimeout(() => setShowAlert(false), 2000);
			return;
		}
		//Peticion al API para agregar o Editar el Contacto
		
	}

	const { store, dispatch } = useGlobalReducer()

	useEffect(() => {
		getContacts(dispatch)
	}, [])

	return (
		<div className="container">
			<form onSubmit={handleSubmit}>
				{showAlert && (
					<div className="alert alert-warning" role="alert">
						Todos los campos son obligatorios
					</div>
				)}
				<input
					type="text"
					className="form-control mb-2"
					placeholder="Name"
					name="name"
					value={contact.name}
					onChange={handleInputsChange}
				/>
				<input
					type="text"
					className="form-control mb-2"
					placeholder="Email"
					name="email"
					value={contact.email}
					onChange={handleInputsChange}
				/>
				<input
					type="text"
					className="form-control mb-2"
					placeholder="Phone"
					value={contact.phone}
					name="phone"
					onChange={handleInputsChange}
				/>
				<input
					type="text"
					className="form-control mb-2"
					placeholder="address"
					value={contact.address}
					name="address"
					onChange={handleInputsChange}
				/>
				<button className="btn btn-success w-100">Salvar</button>
			</form>
			<div className="contacts">
				{
					store.contacts.map(contact => {
						return (
							<ContactCard contact={contact} key={contact.id} />
						)
					})
				}
			</div>
		</div>
	);
}; 
export const getContacts = async (dispatch) => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/monkey/contacts")
    console.log(response);
    if (!response.ok) {
        createAgenda()
        return
    }
    const data = await response.json()
    console.log(data);
    dispatch({type: "set_contacts", payload: data.contacts})
    
}

export const createAgenda = async () => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/monkey", {
        method: "POST"
    })
    console.log(response); 
}

export const addContact = async (dispatch, contact) => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/monkey/contacts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(contact)
    })
    
    if (!response.ok) {
        alert("Error creando el contacto")
        return
    }
    const data = await response.json()
    dispatch({type: "add_contact", payload: data})

}


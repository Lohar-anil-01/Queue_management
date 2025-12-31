import { useState } from "react"
import {FaUserPlus} from "react-icons/fa"

export default function QueueForm ({onAdd}) {
    const [name, setName] = useState("");
    const [service, setService] = useState("");
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // Validation
        if(!name.trim() || !service.trim()) return
        onAdd({name, service});
        setName("");
        setService("");
    }

    return (
        <form className="queue-form" onSubmit={handleSubmit}>
            <h2>Add to queue</h2>
            <div className="form-group">
                <input
                    placeholder="Enter Name"
                    value={name}
                    onChange = {(e) => setName(e.target.value)}
                    type="text"
                />
            </div>
            <div className="form-group">
                <select value={service} onChange={(e) => setService(e.target.value)}>
                    <option value="">Select Service</option>
                    <option value="Pharma">Pharma</option>
                    <option value="Automative">Automative</option>
                    <option value="Tracebility">Tracebility</option>
                    <option value="Defence">Defence</option>
                    <option value="IIOT">IIOT</option>
                    <option value="Any support">Any Support</option>
                </select>
            </div>
            <button type="submit"> <FaUserPlus/> Add Customer</button>
        </form>
    )
}
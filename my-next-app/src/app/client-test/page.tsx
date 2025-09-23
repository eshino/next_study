'use client';
import { useState } from "react";

export default function DogFetcher() {
    const [imageUrl, setImageUrl] = useState(null)
    const [loading, setLoading] = useState(false)
    const fetchDogImage = async () => {
        setLoading(true)
        try{
            const res = await fetch('https://dog.ceo/api/breeds/image/random')
            const data = await res.json()
            setImageUrl(data.message)
        }
        catch(e){
            console.error("Error fetching dog image:", e)
        } finally {
            setLoading(false)
        }

    }

    return (
        <div>
            <button onClick={fetchDogImage}> Fetch Dog Image</button>
            {loading && <p>Loading...</p>}
            {imageUrl && !loading && <img src={imageUrl} alt="Random Dog" style={{maxWidth: '300px', marginTop: '20px'}} />}
        </div>
    )
}
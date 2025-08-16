const express = require("express")
const cors = require("cors")
require("dotenv").config()
const app = express()
const { InitializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");

app.use(cors());
app.use(express.json());

InitializeDatabase();

// const newHotel = {
//   name: "Ram Villa",
//   category: "High-Range",
//   location: "124 Main Street, Ayodhya",
//   rating: 4.9,
//   reviews: [],
//   website: "https://ram-villa-example.com",
//   phoneNumber: "+1234555890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Boating"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: false,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: false,
//   photos: ["https://example.com/hotel1-photo1.jpg", "https://example.com/hotel1-photo2.jpg"],
// };


async function addHotel(newHotel){
    try{
        const hotel = new Hotel(newHotel);
        const SavedHotel = await hotel.save();
        return SavedHotel;
    } catch (error){
        throw error;
    };
} 

// addHotel(newHotel)

app.post("/hotels", async (req, res) => {
    try {
        const saveHotel = await addHotel(req.body)
        res.status(202).json({message: "Hotel added successfully."})
    } catch (error) {
        res.status(500).json({ error: "Failed to add Hotel."})
    }
})

async function readAllHotelData(){
    try {
        const hotelData = await Hotel.find()
        return hotelData;
    } catch (error) {
        console.log("Error in fetching Data", error)
    }
} 

// readAllHotelData()

app.get("/hotels", async (req, res) => {
    try {
        const hotels = await readAllHotelData()
        if (hotels.length != 0) {
            res.json(hotels)
        } else {
            res.status(404).json({error: "Hotels not found."})
        }
    } catch (error) {
        res.status(500).json({error: "Data not found."})
    }
})

async function readByName(hotelName){
    try {
        const hotelByName = await Hotel.findOne({name: hotelName})  
        return hotelByName      
    } catch (error) {
        throw error
    }
}

app.get("/hotels/:name", async (req, res) => {
       try {
        const hotel = await readByName(req.params.name)
        if(hotel){
            res.json(hotel)
        } else {
            res.status(404).json({error:  "Hotelnot found."})
        }
       } catch (error) {
        res.status(500).json({error: "Data not found."})
       }
})

// readByName("Lake View")

async function readHotelByParking(parking){
    try {
        const hotelByParking = await Hotel.find({isParkingAvailable: parking})
        console.log(hotelByParking)       
    } catch (error) {
        throw error
    }

}

// readHotelByParking(true);

async function readHotelWithRestaurent(restaurant){
    try {
        const hotelWithRestaurant = await Hotel.find({isRestaurantAvailable: restaurant})        
        console.log(hotelWithRestaurant)
    } catch (error) {
        throw error
    }
}

// readHotelWithRestaurent(true)

async function midRangeHotel(midRange){
    try {
        const hotelMidRange = await Hotel.find({category: midRange})
        console.log(hotelMidRange)        
    } catch (error) {
        throw error
    }
}

// midRangeHotel("Mid-Range")

async function priceRangeHotel(range){
    try {
        const HotelPriceRange = await Hotel.find({priceRange: range})
        console.log(HotelPriceRange)       
    } catch (error) {
        throw error
    }
}

// priceRangeHotel("$$$$ (61+)")

async function hotelByRating(ratings){
try {
    const hotelRating = await Hotel.find({rating: ratings})
    return hotelRating    
} catch (error) {
    throw error
}
}

app.get("/hotels/rating/:hotelRating", async (req, res) => {
try {
    const hotel = await hotelByRating(req.params.hotelRating)
    if (hotel) {
        res.json(hotel)
    } else {
        res.status(404).json({error: "Hotel not found."})
    }
} catch (error) {
    res.status(500).json({error: "Data not found."})
}
})

// hotelByRating(4.0)

async function hotelByNumber(number){
    try {
        const hotelNumber = await Hotel.findOne({phoneNumber: number})
       return hotelNumber
    } catch (error) {
        throw error
    }
}

// hotelByNumber("+1299655890")

app.get("/hotels/directory/:number", async (req, res) => {
        try {
            const hotel = await hotelByNumber(req.params.number)
            if (hotel) {
                res.json(hotel)
            } else {
                res.status(404).json({error: "Hotel not found"})
            }
        } catch (error) {
            res.status(500).json({error: "Data not found."})
        }
})

async function hotelByCategory(hotelcategory){
    try {
        const hotelCategory = await Hotel.findOne({category: hotelcategory})
        return hotelCategory
    } catch (error) {
        throw error
    }
}

app.get("/hotels/category/:hotelCategory", async(req, res) => {
    try {
        const hotel = await hotelByCategory(req.params.hotelCategory)
        if (hotel) {
            res.json(hotel)
        } else {
            res.status(404).json({error: "Hotel not found"})
        }
    } catch (error) {
        res.status(500).json({error: "Data not found."})
    }
})

async function findHotelAndUpdateById(hotelId, dataToUpdate){
    try {
        const hotelById = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, {new: true})
        return hotelById
    } catch (error) {
         throw error
    }
}

app.post("/hotels/:hotelId", async (req, res) => {
    try {
        const updatedHotel = await findHotelAndUpdateById(req.params.hotelId, req.body)
        if (updatedHotel) {
            res.status(201).json({message: "Hotel rating updated.", updatedHotel: updatedHotel})
        } else {
            res.status(400).json({error: "Failed to update hotel."})
        }
    } catch (error) {
        res.status(500).json({error: "Hotel not found."})
    }
})

// findHotelAndUpdateById("68873e7b7aac53f6a7feb797", {checkOutTime: "11 AM"})

async function findByName(hotelName, dataToUpdate){
    try {
        const hotelByName = await Hotel.findOneAndUpdate({name: hotelName}, dataToUpdate, {new: true})
        console.log(hotelByName)        
    } catch (error) {
        throw error
    }
}

// findByName("Sunset Resort", {rating: 4.2});
 
async function findByNumber(number, dataToUpdate){
    try {
        const hotelByNumber = await Hotel.findOneAndUpdate({phoneNumber: number}, dataToUpdate, {new: true})
        console.log(hotelByNumber)
    } catch (error) {
        throw error
    }
}

// findByNumber("+1299655890", {phoneNumber: "+1997687392"})

async function deleteById(id){
    try {
        const hotelId = await Hotel.findByIdAndDelete(id)
    } catch (error) {
        throw error
    }
}

app.delete("/hotels/:hotelId", async (req, res) => {
    try {
        const deleteHotel = await deleteById(req.params.hotelId)
        res.status(201).json({message: "Hotel deleted successfully"})
    } catch (error) {
        res.status(404).json({error: "Failed to delete Hotel."})
    }
})

// deleteById("688207486acd51cae14b980c")

async function deleteByNumber(number){
    try {
        const hotelNumber = await Hotel.findOneAndDelete({phoneNumber: number})
        console.log(hotelNumber)
    } catch (error) {
        throw error
    }
}

// deleteByNumber("+1234555890")

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}.`)
})
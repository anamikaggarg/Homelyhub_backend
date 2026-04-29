import { Property } from "../Models/PropertyModel.js";
import { APIFeatures } from "../utils/APIFeatures.js";
import imagekit from "../utils/ImagekitIO.js";

// 👉 GET SINGLE PROPERTY
export const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    res.status(200).json({
      status: "success",
      data: property,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// 👉 CREATE PROPERTY (FIXED)
export const createProperty = async (req, res) => {
  try {
    const {
      propertyName,
      description,
      propertyType,
      roomType,
      extraInfo,
      address,
      amenities,
      checkInTime,
      checkOutTime,
      maximumGuest,
      price,
      images = [],
    } = req.body;

    let uploadedImages = [];

    // ✅ SAFE IMAGE UPLOAD (optional)
    if (images.length > 0) {
      for (const img of images) {
        try {
          const result = await imagekit.upload({
            file: img.url,
            fileName: `property_${Date.now()}.jpg`,
            folder: "property_images",
          });

          uploadedImages.push({
            url: result.url,
            public_id: result.fileId,
          });
        } catch (err) {
          console.log("Image upload failed, using original URL");
          uploadedImages.push({
            url: img.url,
          });
        }
      }
    }

    // ✅ CREATE PROPERTY
    const property = await Property.create({
      propertyName,
      description,
      propertyType,
      roomType,
      extraInfo,
      address,
      amenities,
      checkInTime,
      checkOutTime,
      maximumGuest,
      price,
      images: uploadedImages,
      userId: req.user?.id || null, // safe
    });

    res.status(201).json({
      status: "success",
      data: property,
    });
  } catch (error) {
    console.error("Create Property Error:", error);
    res.status(500).json({
      status: "fail",
      message: "Internal server error",
    });
  }
};

// 👉 GET ALL PROPERTIES (FIXED)
export const getProperties = async (req, res) => {
  try {
    const features = new APIFeatures(Property.find(), req.query)
      .filter()
      .search()
      .paginate();

    const properties = await features.query;
    const total = await Property.countDocuments();

    res.status(200).json({
      status: "success",
      no_of_responses: properties.length,
      all_properties: total,
      data: properties,
    });
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

// 👉 GET USER PROPERTIES
export const getUsersProperties = async (req, res) => {
  try {
    const userId = req.user._id;

    const properties = await Property.find({ userId });

    res.status(200).json({
      status: "success",
      data: properties,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};
import React from "react";
import "./ContactDesigner.css"; // Custom styles
import "bootstrap/dist/css/bootstrap.min.css";

const designers = [
  {
    name: "Aarav Mehta",
    description: "UI/UX Designer with 5 years of experience.",
    photo: "https://randomuser.me/api/portraits/men/75.jpg",
    whatsapp: "+911234567890",
  },
  {
    name: "Kavya Sharma",
    description: "Freelance designer specializing in brand identity.",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    whatsapp: "+919876543210",
  },
  {
    name: "Rohan Patel",
    description: "Motion graphics and visual designer.",
    photo: "https://randomuser.me/api/portraits/men/52.jpg",
    whatsapp: "+919812345678",
  },
];

const ContactDesigner = () => {
  return (
    <div classNameNameName="container py-5">
      <h1 classNameNameName="text-center mb-4">Contact Designer</h1>
      <div classNameNameName="row">
        {designers.map((designer, index) => (
          <div classNameNameName="col-md-4 mb-4" key={index}>
            <div classNameNameName="card h-100 text-center">
              <img
                src={designer.photo}
                alt={designer.name}
                classNameNameName="card-img-top rounded-circle mx-auto mt-4 profile-img"
              />
              <div classNameNameName="card-body">
                <h5 classNameNameName="card-title">{designer.name}</h5>
                <p classNameNameName="card-text">{designer.description}</p>
              </div>
              <div classNameNameName="card-footer bg-transparent">
                <a
                  href={`https://wa.me/${designer.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  classNameNameName="btn btn-success"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactDesigner;

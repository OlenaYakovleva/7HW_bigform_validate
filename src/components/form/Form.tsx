import "./Form.css";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


//regex for showing an error while typing in the input field
const userSchema = z.object({
  firstName: z
    .string()
    .min(5, { message: "First name must be at least 5 characters" })
    .max(25, { message: "First name must be at most 25 characters" })
    .regex(/^[A-Z][a-zA-Z]*$/, { message: "First name must start with an uppercase letter and contain only Latin letters" }),

  lastName: z
    .string()
    .min(5, { message: "Last name must be at least 5 characters" })
    .max(25, { message: "Last name must be at most 25 characters" })
    .regex(/^[A-Z][a-zA-Z]*$/, { message: "Last name must start with an uppercase letter and contain only Latin letters" }),

  email: z
    .string()
    .regex(/^[A-Za-z._-]{3,}@[A-Za-z.-]+\.[A-Za-z]{2,}$/, { message: "Invalid email format" }),

  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .max(20, { message: "Password must be at most 20 characters" })
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
      message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    }),

  address: z
    .string()
    .min(5, { message: "Address must be at least 5 characters" })
    .regex(/^[A-Za-z0-9\s]+$/, { message: "Address must contain only Latin letters and numbers" }),

  city: z
    .string()
    .min(5, { message: "City must be at least 5 characters" })
    .max(25, { message: "City must be at most 25 characters" })
    .regex(/^[A-Z][a-zA-Z]*$/, { message: "City must start with an uppercase letter and contain only Latin letters" }),

  region: z.string().optional(),

  zip: z
    .string()
    .regex(/^\d{5}$/, { message: "Zip must contain exactly 5 digits" }),
});

type UserSchema = z.infer<typeof userSchema>;

export function Form() {
  const [output, setOutput] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit: SubmitHandler<UserSchema> = (data) => {
    const resultText = `
First Name: ${data.firstName}
Last Name: ${data.lastName}
Email: ${data.email}
Password: ${data.password}
Address: ${data.address}
City: ${data.city}
Region: ${data.region || "Not specified"}
Zip: ${data.zip}
    `.trim();

    setOutput(resultText);
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} 
      
      className="form-container mt-5" id="task-10">
        <h3 className="form-title">Заповніть інформацію про користувача</h3>
        <div className="row g-3">

        
          <div className="col-md-6 field-group">
            <label htmlFor="inputFirstName" className="form-label">First Name</label>
            <input {...register("firstName")} 
            type="text" className="form-control" id="inputFirstName" />
            {errors.firstName && <p className="error-text">{errors.firstName.message}</p>}
          </div>

      
          <div className="col-md-6 field-group">
            <label htmlFor="inputLastName" className="form-label">Last Name</label>
            <input {...register("lastName")}
             type="text" className="form-control" id="inputLastName" />
            {errors.lastName && <p className="error-text">{errors.lastName.message}</p>}
          </div>


          <div className="col-md-6 field-group">
            <label htmlFor="inputEmail" className="form-label">Email</label>
            <input {...register("email")} 
            type="email" className="form-control" id="inputEmail" />
            {errors.email && <p className="error-text">{errors.email.message}</p>}
          </div>

 
          <div className="col-md-6 field-group">
            <label htmlFor="inputPassword" className="form-label">Password</label>
            <input {...register("password")}
             type="password" className="form-control" id="inputPassword" />
            {errors.password && <p className="error-text">{errors.password.message}</p>}
          </div>

         
          <div className="col-12 field-group">
            <label htmlFor="inputAddress" className="form-label">Address</label>
            <input {...register("address")} 
            type="text" className="form-control" id="inputAddress" />
            {errors.address && <p className="error-text">{errors.address.message}</p>}
          </div>


          <div className="col-md-6 field-group">
            <label htmlFor="inputCity" className="form-label">City</label>
            <input {...register("city")} 
            type="text" className="form-control" id="inputCity" />
            {errors.city && <p className="error-text">{errors.city.message}</p>}
          </div>


          <div className="col-md-4 field-group">
            <label htmlFor="inputRegion" className="form-label">Region</label>
            <select {...register("region")} 
            id="inputRegion" className="form-select">
              <option value="">Choose...</option>
              <option value="Kharkiv">Kharkiv</option>
              <option value="Odesa">Odesa</option>
              <option value="Dnipro">Dnipro</option>
              <option value="Zaporizhzhia">Zaporizhzhia</option>
              <option value="Mykolaiv">Mykolaiv</option>
              <option value="Luhansk">Luhansk</option>
              <option value="Vinnytsia">Vinnytsia</option>
              <option value="Khmelnitskiy">Khmelnitskiy</option>
              <option value="Chernihiv">Chernihiv</option>
            </select>
          </div>

  
          <div className="col-md-2 field-group">
            <label htmlFor="inputZip" className="form-label">Zip</label>
            <input {...register("zip")} 
            type="text" className="form-control" id="inputZip" />
            {errors.zip && <p className="error-text">{errors.zip.message}</p>}
          </div>

          <div className="col-12 mt-4">
            <button type="submit" className="btn-submit">Відправити форму</button>
          </div>
        </div>
      </form>

 {/* restult */}
      <div id="out-1" className="mt-4">
        {output && <pre>{output}</pre>}
      </div>
    </>
  );
}

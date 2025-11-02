import { object, string } from 'yup';

export const registerSchema = object({
  email: string().email("Email not valid").required("please enter your email"),
  name: string().min(3, "Name must be at least 3 characters"),
  password: string().min(6, "password must be at least 6 characters"),
});

export const loginSchema = object({
  email: string().email("Email not valid").required("please enter your email"),
  password: string().min(6, "password must be at least 6 characters"),
});

export const validate = (schema) => async (req, res, next) => {
  try {
    await schema.validate(req.body, { abortEarly: false});
    next();
  } catch (error) {
    console.log(error.errors);
    const errRegister = error.errors.join(', ')
    const err = new Error(errRegister)
    next(err);
  }
}
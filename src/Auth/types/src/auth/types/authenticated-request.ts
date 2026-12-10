import { User } from "../../../../../user/entities/user.entity.js";

export interface AuthenticatedRequest extends Request {
  user : User
}
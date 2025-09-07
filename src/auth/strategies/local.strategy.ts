import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "../auth.service";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: AuthService) {
        super(
            { 
                usernameField: 'email', 
                // default: passwordField: 'password'
            }
        ); // use 'email' instead of default 'username'
    }

    async validate(email: string, password: string) {
        // Implement your user validation logic here
        // For example, call a user service to validate credentials
        // Return the user object if validation is successful, otherwise throw an error
        return this.authService.validateUser(email, password); // Pass both email and password
        // req.user gets assigned the returned value
    }
}
import { registerAs } from "@nestjs/config";
import { JwtModuleOptions } from "@nestjs/jwt";

export default registerAs(
    'jwt',
    (): JwtModuleOptions => ({
        secret: process.env.JWT_SECRET, // Replace with your own secret
        signOptions: {
            expiresIn: process.env.JWT_EXPIRES_IN, // Token expiration time e.g '60m', '2h', '1d'
        },
    })
);
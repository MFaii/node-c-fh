import { bcryptAdapter, JwtAdapter } from "../../config";
import { UserModel } from "../../data";
import { CustomError, LoginUserDto, UserEntity } from "../../domain";
import { RegisterUserDto } from "../../domain/dtos/auth/register-user.dto";

export class AuthService {
	constructor() {}

	public async registerUser(registerUserDto: RegisterUserDto) {
		const existUser = await UserModel.findOne({ email: registerUserDto.email });
		if (existUser) throw CustomError.badRequest("Email already exist");

		try {
			const user = new UserModel(registerUserDto);

			// Encriptar la password
			user.password = bcryptAdapter.hash(registerUserDto.password);

			await user.save();
			// JWT (para mantener la autenticacion del user)

			// Email de confirmacion

			const { password, ...rest } = UserEntity.fromObject(user);

			return { user: { rest }, token: "ABC" };
		} catch (error) {
			throw CustomError.internalServer(`${error}`);
		}

		return "todo ok";
	}

	public async loginUser(loginUserDto: LoginUserDto) {
		// FindOne para verificar si existe

		const user = await UserModel.findOne({ email: loginUserDto.email });
		if (!user) throw CustomError.badRequest("Email not exist");

		// hasMatch? metodo compare(password, hash)
		const isMatching = bcryptAdapter.compare(loginUserDto.password, user.password);
		if (!isMatching) throw CustomError.badRequest("Password is not valid");

		const { password, ...userEntity } = UserEntity.fromObject(user);

		const token = await JwtAdapter.generateToken({ id: user.id, email: user.email });
		if (!token) throw CustomError.internalServer("Error while creating JWT");

		return {
			user: userEntity,
			token: token,
		};
	}
}

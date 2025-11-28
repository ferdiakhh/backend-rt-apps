
const { User } = require("../models")

module.exports = class UserService {
    static async findOneByEmail(email) {
        try {
            const user = await User.findOne({ where: { email } })
            return user
        } catch (error) {
            return null
        }
    }

    static async findOneById(id) {
        try {
            const user = await User.findByPk(id)

            if (!user) {
                return null
            }

            const userData = user.toJSON()
            delete userData.password

            return userData
        } catch (error) {
            return null
        }
    }
}

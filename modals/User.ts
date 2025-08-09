
import { model, Schema } from "mongoose";
import type { UserProps } from "../types.ts";


const userSchema = new Schema<UserProps>({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: [6, 'Password must be at least 6 characters long']
    },
    name: {
        type: String,
        trim: true,
        maxlength: [50, 'Name cannot be more than 50 characters']
    },
    avatar: {
        type: String,
        default: null
    },
    created: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields automatically
})

// Add method to check password
userSchema.methods.matchPassword = async function(enteredPassword: string): Promise<boolean> {
    return enteredPassword === this.password; // Replace this with proper password comparison when you add hashing
};

// Add any pre-save middleware here (for example, password hashing)
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        next();
    }
    // Add password hashing here when you implement it
    next();
});

const User = model<UserProps>('User', userSchema);
export default User;
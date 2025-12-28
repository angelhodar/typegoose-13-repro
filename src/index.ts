import mongoose from 'mongoose';
import { Types } from 'mongoose';
import { CampaignModel } from './models/Campaign';
import { UserModel } from './models/User';

async function main() {
  await mongoose.connect('mongodb://localhost:27017/typegoose-repro');
  console.log('Connected to MongoDB');

  try {
    // Create a test user
    const user = await UserModel.create({
      name: 'Test User',
      email: 'test@example.com'
    });
    console.log('Created user:', user._id);

    // Create a test campaign
    const campaign = await CampaignModel.create({
      name: 'Test Campaign',
      user: user._id
    });
    console.log('Created campaign:', campaign._id);

    // BUG: Filtering with string causes TypeScript error
    const userIdAsString = user._id.toString();
    
    // TypeScript error: Type 'string' is not assignable to type 'Ref<User>'
    const campaignsByString = await CampaignModel.find({ user: userIdAsString });
    console.log('Campaigns found with string:', campaignsByString.length);

    // BUG: Filtering with ObjectId causes TypeScript error
    const userIdAsObjectId = new Types.ObjectId(userIdAsString);
    
    // TypeScript error: Type 'ObjectId' is not assignable to type 'Ref<User>'
    const campaignsByObjectId = await CampaignModel.find({ user: userIdAsObjectId });
    console.log('Campaigns found with ObjectId:', campaignsByObjectId.length);

    // The same happens here
    const campaignsByRef = await CampaignModel.find({ user: user._id });
    console.log('Campaigns found with Ref:', campaignsByRef.length);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

main().catch(console.error);

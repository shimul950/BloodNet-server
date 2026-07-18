import BloodDonationCampaignSchema from "../models/BloodDonationCampaignSchema";
import UserSchema from "../models/UserSchema";
import { Request, Response, NextFunction } from "express";

export default async function createCampaign(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { title, description, photo, startDate, endDate, address } = req.body;
  try {
    // create new campaing
    // const campaign = new BloodDonationCampaignSchema({
    //   title,
    //   description,
    //   photo,
    //   startDate,
    //   endDate,
    //   address,
    // });

    // // save campaign
    // const campagindata = await campaign.save();


    const campagindata = await BloodDonationCampaignSchema.insertMany([
      {
        "title": "Save a Life: Mega Blood Donation Event",
        "description": "Participate in our mega blood donation event and be a hero. Your generosity can save multiple lives in our community. Save a Life: Mega Blood Donation Event is an opportunity to make a significant impact on the lives of others. By participating in this event, you can be a hero and save multiple lives through your generous blood donation. Every donation has the potential to make a life-saving difference, and your contribution can help ensure an adequate blood supply for those in need. Through community engagement and outreach efforts, Save a Life aims to raise awareness about the importance of blood donation and inspire others to become regular donors. Together, we can make a difference and save lives in our community.",
        "photo": "https://i.ibb.co/LJmQjyt/cm2.jpg",
        "startDate": "2024-05-20",
        "endDate": "2024-05-25",
        "address": "Khulna, Sonnadanga"
      },
      {
        "title": "Unity for Blood: Community Campaign",
        "description": "Let's come together as a community to support our local hospitals. Donate blood and be a part of this unity for a healthier society. Blood is the essence of life, and donating it is one of the most selfless acts one can do. Unity for Blood: Community Campaign aims to promote unity and solidarity among community members while raising awareness about the importance of blood donation. By donating blood, you not only save lives but also strengthen the bonds within your community. This campaign seeks to inspire people from all walks of life to contribute to this noble cause and make a positive impact on the lives of others. Through community engagement events, educational initiatives, and outreach programs, Unity for Blood encourages individuals to become regular blood donors and champions of public health.",
        "photo": "https://i.ibb.co/LJmQjyt/cm2.jpg",
        "startDate": "2024-02-15",
        "endDate": "2024-03-20",
        "address": "Chittagong, Agrabad"
      },
      {
        "title": "Youth for Blood: Student-Led Campaign",
        "description": "Empower the youth to contribute to the well-being of society. This student-led blood donation campaign aims to create a positive impact. Youth for Blood: Student-Led Campaign is an initiative led by young people who are passionate about making a difference in their communities. By empowering the youth to become advocates for blood donation, this campaign aims to create a positive impact on public health and well-being. Through educational programs, awareness campaigns, and community outreach events, Youth for Blood encourages students to become active participants in the blood donation process and advocates for the importance of regular blood donations. Together, we can empower the next generation to make a difference and save lives.",
        "photo": "https://i.ibb.co/fn6XrGH/doctor.jpg",
        "startDate": "2024-06-15",
        "endDate": "2024-06-20",
        "address": "Sylhet, Habiganj"
      },
      {
        "title": "Hopeful Hearts Blood Drive",
        "description": "Spread hope by giving the gift of life. Join our blood donation campaign and be a beacon of light for those in medical need. Hopeful Hearts Blood Drive is a community-driven initiative aimed at spreading hope and saving lives through blood donation. By participating in this campaign, you can make a meaningful difference in the lives of individuals facing medical challenges. Every donation counts, and your generosity can provide hope and healing to those in need. Through community outreach events, educational programs, and blood donation drives, Hopeful Hearts Blood Drive aims to raise awareness about the importance of blood donation and inspire others to join the cause. Together, we can make a positive impact on public health and support our communities in times of need.",
        "photo": "https://i.ibb.co/fn6XrGH/doctor.jpg",
        "startDate": "2024-04-10",
        "endDate": "2024-04-15",
        "address": "Rajshahi, Boalia"
      },
      {
        "title": "Blood group test",
        "description": "A blood group test is a medical procedure essential for identifying an individual's blood type, primarily determined by the presence or absence of specific antigens on the surface of red blood cells. The test, commonly conducted through blood typing in a laboratory setting, categorizes blood into various groups, notably the ABO system (A, B, AB, O) and the Rh factor (positive or negative). This classification is pivotal for ensuring compatibility in blood transfusions, organ transplants, and prenatal care, as mismatched blood types can lead to severe adverse reactions. Blood group testing also aids in antibody screening and crossmatching to mitigate risks during transfusions",
        "photo": "https://i.ibb.co/zfYbZfC/cm1.jpg",
        "startDate": "2024-03-08",
        "endDate": "2024-03-10",
        "address": "Rajshahi medical college, Rajshahi"
      },
      {
        "title": "Organization",
        "description": "This is the organization",
        "photo": "https://i.ibb.co/QmWg5J0/pngwing-com.png",
        "startDate": "2025-12-30",
        "endDate": "2024-02-21T18:00:00",
        "address": "123 Main Street, Cityville"
      }
    ])
    res.status(201).json({
      message: "sucessfully created campaign",
      campaign: campagindata,
    });
  } catch (error) {
    next(error);
  }
}

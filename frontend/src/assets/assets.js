import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.jpg'
import about_image from './about_image.jpg'
import logo from './logo.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.png'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.png'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import doc16 from './doc16.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatrician from './Pediatricians.svg'
import specialization_icon from './specialization_icon.png'
import admin_panel from './admin-panel.png'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo,
    specialization_icon,
    admin_panel
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatrician',
        image: Pediatrician
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

// export const doctors = [
//     {
//         _id: 'doc1',
//         name: 'Dr. Richard James',
//         image: doc1,
//         speciality: 'General physician',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '17th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc2',
//         name: 'Dr. Emily Larson',
//         image: doc2,
//         speciality: 'Gynecologist',
//         degree: 'MBBS',
//         experience: '3 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 60,
//         address: {
//             line1: '27th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc3',
//         name: 'Dr. Sarah Patel',
//         image: doc3,
//         speciality: 'Dermatologist',
//         degree: 'MBBS',
//         experience: '1 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 30,
//         address: {
//             line1: '37th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc4',
//         name: 'Dr. Christopher Lee',
//         image: doc4,
//         speciality: 'Pediatricians',
//         degree: 'MBBS',
//         experience: '2 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 40,
//         address: {
//             line1: '47th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc5',
//         name: 'Dr. Jennifer Garcia',
//         image: doc5,
//         speciality: 'Neurologist',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '57th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc6',
//         name: 'Dr. Andrew Williams',
//         image: doc6,
//         speciality: 'Neurologist',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '57th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc7',
//         name: 'Dr. Christopher Davis',
//         image: doc7,
//         speciality: 'General physician',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '17th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc8',
//         name: 'Dr. Timothy White',
//         image: doc8,
//         speciality: 'Gynecologist',
//         degree: 'MBBS',
//         experience: '3 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 60,
//         address: {
//             line1: '27th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc9',
//         name: 'Dr. Ava Mitchell',
//         image: doc9,
//         speciality: 'Dermatologist',
//         degree: 'MBBS',
//         experience: '1 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 30,
//         address: {
//             line1: '37th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc10',
//         name: 'Dr. Jeffrey King',
//         image: doc10,
//         speciality: 'Pediatricians',
//         degree: 'MBBS',
//         experience: '2 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 40,
//         address: {
//             line1: '47th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc11',
//         name: 'Dr. Zoe Kelly',
//         image: doc11,
//         speciality: 'Neurologist',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '57th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc12',
//         name: 'Dr. Patrick Harris',
//         image: doc12,
//         speciality: 'Neurologist',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '57th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc13',
//         name: 'Dr. Chloe Evans',
//         image: doc13,
//         speciality: 'General physician',
//         degree: 'MBBS',
//         experience: '4 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 50,
//         address: {
//             line1: '17th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc14',
//         name: 'Dr. Ryan Martinez',
//         image: doc14,
//         speciality: 'Gynecologist',
//         degree: 'MBBS',
//         experience: '3 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 60,
//         address: {
//             line1: '27th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
//     {
//         _id: 'doc15',
//         name: 'Dr. Amelia Hill',
//         image: doc15,
//         speciality: 'Dermatologist',
//         degree: 'MBBS',
//         experience: '1 Years',
//         about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
//         fees: 30,
//         address: {
//             line1: '37th Cross, Richmond',
//             line2: 'Circle, Ring Road, London'
//         }
//     },
// ]

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Ramesh Kumar',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Ramesh Kumar is a committed general physician with a strong focus on preventive healthcare and early detection of medical conditions. He provides comprehensive primary healthcare, ensuring that his patients receive holistic treatment tailored to their needs. With extensive experience in managing common illnesses, chronic conditions, and overall wellness, Dr. Ramesh ensures that every patient receives compassionate care and the latest treatment options available in primary care.',
        fees: 500,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Anjali Sharma',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Anjali Sharma is a passionate and skilled gynecologist specializing in women’s health across all life stages. From adolescent care to menopause management, Dr. Anjali offers expert services in reproductive health, prenatal care, fertility treatments, and family planning. She combines her vast knowledge with empathy to ensure women receive holistic, personalized care that meets their unique health needs. Dr. Anjali is dedicated to empowering women with the information and tools needed to maintain their health and well-being.',
        fees: 600,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Pradip Mehta',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Dr. Pradip Mehta is a dynamic dermatologist providing expert care in both medical and cosmetic dermatology. With a keen interest in treating a wide range of skin conditions such as acne, eczema, and psoriasis, Dr. Pradip works with patients to offer tailored treatment plans. He also specializes in non-invasive cosmetic procedures, helping individuals improve their skin’s appearance and self-confidence. His gentle and holistic approach to skincare ensures a thorough, patient-centered treatment experience.',
        fees: 300,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Arjun Verma',
        image: doc4,
        speciality: 'Pediatrician',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Arjun Verma is a compassionate pediatrician with a focus on child health and wellness. His experience in treating children from infancy through adolescence enables him to provide comprehensive care that is both effective and comforting for parents and children alike. Dr. Arjun is dedicated to not only treating illnesses but also promoting preventive care, growth monitoring, and vaccination schedules to ensure a healthy childhood. His patient-friendly approach helps reduce children’s anxiety and fosters a positive healthcare experience for young ones.',
        fees: 400,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Neha Desai',
        image: doc5,
        speciality: 'Gastroenterologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Neha Desai is a dedicated gastroenterologist who focuses on diagnosing and treating disorders of the digestive system. With expertise in managing conditions such as acid reflux, irritable bowel syndrome (IBS), and liver diseases, Dr. Neha takes a personalized approach to care. She is particularly skilled at identifying complex digestive issues through advanced diagnostic tools and providing effective treatment strategies, including dietary and lifestyle recommendations. Dr. Neha’s commitment to patient education empowers individuals to take control of their digestive health.',
        fees: 1000,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Rahul Singh',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Rahul Singh is a skilled neurologist specializing in the diagnosis and treatment of neurological disorders. He is dedicated to providing evidence-based care for conditions such as epilepsy, stroke, and chronic migraines, and works closely with patients to manage symptoms and improve their quality of life. Dr. Rahul emphasizes a holistic approach, integrating medical treatments with lifestyle management, patient education, and support. He is known for his compassionate and empathetic approach to care, making complex neurological conditions easier to understand and manage.',
        fees: 500,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Suresh Iyer',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Suresh Iyer is a dedicated general physician with a comprehensive approach to primary care. With a strong emphasis on preventive health and chronic disease management, Dr. Suresh strives to provide personalized healthcare solutions that address the root causes of illness, not just the symptoms. His ability to build long-term relationships with his patients helps him understand their unique health needs and offer treatments that focus on overall well-being. Dr. Suresh also advocates for healthy lifestyle choices and preventive measures to minimize the risk of diseases.',
        fees: 500,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Mihir Nair',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Mihir Nair is a compassionate gynecologist dedicated to providing personalized care for women through every stage of life. From managing menstrual disorders to offering support during pregnancy and menopause, Dr. Mihir takes a holistic approach to women’s health. His expertise includes fertility care, preconception counseling, and minimally invasive surgeries. Dr. Mihir is committed to ensuring that his patients feel comfortable and informed, empowering them to make the best health decisions for themselves.',
        fees: 700,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Aisha Qureshi',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Dr. Aisha Qureshi offers expert care in the field of dermatology, providing advanced treatments for a wide range of skin conditions, including acne, eczema, rosacea, and psoriasis. Dr. Aisha also specializes in aesthetic dermatology, offering treatments that improve skin appearance and help patients achieve healthy, glowing skin. She combines the latest dermatological techniques with a patient-focused approach, ensuring that each treatment plan is tailored to meet individual skin needs and health goals.',
        fees: 300,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Rohit Shetty',
        image: doc10,
        speciality: 'Pediatrician',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Rohit Shetty is a caring pediatrician specializing in the health and development of children. He is committed to offering personalized, comprehensive care from birth through adolescence. Whether it’s managing common childhood illnesses, conducting routine wellness check-ups, or providing vaccination schedules, Dr. Rohit ensures that children receive the highest quality of care in a warm, nurturing environment. He works closely with parents to address concerns and promote healthy growth and development.',
        fees: 400,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Kavya Rao',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Kavya Rao is an expert in neurology with a focus on providing comprehensive care for patients suffering from neurological disorders. She specializes in treating conditions such as epilepsy, multiple sclerosis, and Parkinson’s disease. Dr. Kavya takes an integrated approach to care, using advanced diagnostic tools and therapies to address both the physical and emotional aspects of neurological conditions. She is committed to ensuring her patients receive the highest quality care through both clinical expertise and compassionate support.',
        fees: 1200,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Manish Gupta',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Manish Gupta is a highly trained neurologist known for his compassionate care and extensive experience in managing neurological conditions. His expertise includes treating chronic pain, strokes, brain injuries, and cognitive disorders. Dr. Manish is committed to providing personalized care that not only addresses the medical aspects of neurological diseases but also focuses on improving patients’ quality of life through holistic approaches. He strives to make complex medical conditions more understandable and supports patients throughout their treatment journey.',
        fees: 1000,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Pooja Bhatt',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Pooja Bhatt is a dedicated general physician known for her commitment to preventive healthcare and chronic disease management. She takes a proactive approach to treating a wide range of common and complex illnesses, emphasizing early diagnosis and intervention. Dr. Pooja works closely with her patients to provide personalized care and educate them on lifestyle changes to maintain long-term health. She ensures that her patients feel supported and empowered to take control of their health journey.',
        fees: 500,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Tanay Kapoor',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Tanay Kapoor is a highly skilled gynecologist specializing in women’s health. His expertise includes managing reproductive health, fertility issues, and prenatal care. Dr. Tanay believes in a compassionate, patient-centered approach, taking the time to understand each woman’s unique health needs. Whether it’s assisting with fertility treatments, navigating pregnancy, or managing gynecological conditions, Dr. Tanay is dedicated to providing personalized care and empowering women to make informed decisions about their health and well-being.',
        fees: 600,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Sneha Reddy',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Dr. Sneha Reddy is a compassionate dermatologist combining clinical dermatology with cosmetic care to improve both the health and appearance of her patients’ skin. She specializes in the treatment of skin conditions like acne, eczema, and psoriasis, and offers cutting-edge cosmetic dermatology treatments to enhance skin texture and tone. Dr. Sneha is dedicated to providing individualized care plans, helping patients feel more confident in their skin through evidence-based treatments.',
        fees: 300,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc16',
        name: 'Dr. Shayam Karmakar',
        image: doc16,
        speciality: 'Gastroenterologist',
        degree: 'MBBS, MD (Gastroenterology)',
        experience: '7 Years',
        about: 'Dr. Shayam Karmakar is an experienced gastroenterologist known for his expertise in treating complex digestive issues, including liver disorders, inflammatory bowel diseases, and gastrointestinal cancers. He combines evidence-based medicine with a personalized care approach to help patients achieve better digestive health. Dr. Shayam takes the time to understand his patients’ needs and works with them to develop a comprehensive treatment plan that improves their digestive function and overall well-being.',
        fees: 700,
        address: {
            line1: '12th Main, Indiranagar',
            line2: 'Kolkata, West Bengal'
        }
    }
];


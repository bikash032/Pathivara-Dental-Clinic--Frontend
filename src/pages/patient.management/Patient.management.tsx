
import { PageTitle } from "@/components/page-title/PageTitle"
import Image from "../../../public/Blue Tosca Simple Tooth Logo.png"

const LABEL_WIDTH = ""

import { FormInputProps } from "@/components/form/formLabel"
import { Input } from "antd"
import TableForPatient from "@/components/smallComponents/table"

const PatientManagement = () => {

    return (<>

        <div className="w-screen h-screen m-8 pr-15 bg-white">
            <div className="w-full h-32 bg-white   ">
                <div className="flex ">
                    <div className=" flex  w-3/5">
                        <img className="rounded-full h-25 w-25  mt-5 ml-5" src={Image} alt="" />
                        <div className="">
                            <p className="mt-3 ml-5">Dr. Shambhu Bishokarma</p>
                            <p className=" ml-5">Dental Surgeon</p>
                            <p className=" ml-5">BDS (Nobel Medical College)</p>
                            <p className=" ml-5">NMC NO. 28808</p>
                        </div>
                    </div>
                    <div className="w-4/4 flex justify-between ">
                        <div className="mt-5">
                            <PageTitle title="Pathivara Dental Clinic" />
                            <p className="ml-15">Chaudandigadi-6, Beltar, Udayapur</p>
                            <p className="ml-15">Phone: 9863906876, 9811047321</p>
                        </div>
                        <div className="m-10 ">
                            PAN No. 615188959
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="border-t border border-cyan-500 w-full"></div>
                    <div className="border-t border border-cyan-500 w-full"></div>
                    <div className="border-t border mt-0.5 border-cyan-500 w-full"></div>
                </div>
                <div className="w-full h-20 border-b-2 border-cyan-500  bg-white">
                    <div className="flex flex-col ml-5 mt-2 gap-2">
                        <div className={`${LABEL_WIDTH} flex`}>
                            <div className="flex flex-row w-1/3">

                                <FormInputProps label=" Name:" htmlFor="name" /> <Input className="" />
                            </div>
                            <div className="flex flex-row w-1/3">

                                <FormInputProps label="Age:" htmlFor="name" />
                                <Input className="" />
                            </div>
                            <div className="flex flex-row w-1/3">

                                <FormInputProps label="Sex:" htmlFor="name" /><Input className="" />

                            </div>
                        </div>
                        <div className={`${LABEL_WIDTH} flex`}>
                            <div className="flex flex-row w-1/3">

                                <FormInputProps label=" Address:" htmlFor="name" /> <Input className="" />
                            </div>
                            <div className="flex flex-row w-1/3">

                                <FormInputProps label="Phone:" htmlFor="name" /> <Input className="" />

                            </div>
                            <div className="flex flex-row w-1/3">

                                <FormInputProps label="Date:" htmlFor="name" /><Input className="" />

                            </div>
                        </div>
                        {/* <FormInput
                                type={FormInputs.TEXT}
                                className="w-full"
                                id="name"
                                placeholder="Please input your username..."
                                control=""
                                name="name"
                                errorMsg=""
                            /> */}
                    </div>
                </div>
                <div className="w-full border border-cyan-400 h-50">
                    <div className="">
                        <p className="underline m-5 italic">Treatment Plan:</p>
                    </div>
                </div>
                
                <div className="w-full h-screen bg-white ">
                    <div className="w-full border  h-full ">
                        <TableForPatient />
                    </div>
                </div>
            </div>
        </div>

        <div className="w-full h-full ">

        </div>
    </>)
}

export default PatientManagement
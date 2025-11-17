import { Heading, HStack, Image, LinkBox, LinkOverlay, Text } from "@chakra-ui/react"
import { LuLandPlot, LuMapPin } from "react-icons/lu";

export interface LandBoxProps {
    imageSrc: string; 
    href: string; 
    title: string; 
    location: string; 
    width: number; 
}

const LandBox = ( { imageSrc, title, href, location, width } : LandBoxProps ) => {
    return ( 
        <LinkBox as={"article"} maxW="md" p="5" borderColor={"border"} borderWidth="2px" rounded="md">
            <Image src={imageSrc} marginBottom={2}/>
            <Heading color={"brand"} fontSize={"lg"} marginBottom={1}>
                <LinkOverlay href={href}>
                    {title}
                </LinkOverlay>
            </Heading>
            <HStack color={"brand"}>
                <LuMapPin color="brand"/>
                <Text fontSize={"md"} color={"brand"}>
                    {location}
                </Text> 
            </HStack>
            <HStack color={"brand"}>
                <LuLandPlot color="brand"/> 
                <Text fontSize={"md"} color={"brand"}>
                    {width} sqm
                </Text>
            </HStack>
        </LinkBox>
    )
}

export default LandBox; 

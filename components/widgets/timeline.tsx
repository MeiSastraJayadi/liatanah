import { Text, Timeline } from "@chakra-ui/react"
import { useTranslations } from "next-intl"
import { LuHandshake, LuListTodo, LuMapPinCheck, LuMessageCircle } from "react-icons/lu"


const BuyTimeline = () => {
    
    const t = useTranslations("Process");

    return (
        <Timeline.Root maxW="400px" size={"xl"}>
        <Timeline.Item>
            <Timeline.Connector>
            <Timeline.Separator />
            <Timeline.Indicator bgColor={"brand"}>
                <LuMessageCircle />
            </Timeline.Indicator>
            </Timeline.Connector>
            <Timeline.Content>
            <Timeline.Title color={"brand"} textStyle={"lg"}>{t('title_1')}</Timeline.Title>
            <Text textStyle="md">
                {t('description_1')}
            </Text>
            </Timeline.Content>
        </Timeline.Item>

        <Timeline.Item>
            <Timeline.Connector>
            <Timeline.Separator />
            <Timeline.Indicator bgColor={"brand"}>
                <LuListTodo />
            </Timeline.Indicator>
            </Timeline.Connector>
            <Timeline.Content>
            <Timeline.Title color={"brand"} textStyle={"lg"}>{t('title_2')}</Timeline.Title>
            <Text textStyle="md">
                {t('description_2')}
            </Text>
            </Timeline.Content>
        </Timeline.Item>

        <Timeline.Item>
            <Timeline.Connector>
            <Timeline.Separator />
            <Timeline.Indicator bgColor={"brand"}>
                <LuMapPinCheck />
            </Timeline.Indicator>
            </Timeline.Connector>
            <Timeline.Content>
            <Timeline.Title color={"brand"} textStyle={"lg"}>{t('title_3')}</Timeline.Title>
            <Text textStyle="md">
                {t('description_3')}
            </Text>
            </Timeline.Content>
        </Timeline.Item>

        <Timeline.Item>
            <Timeline.Connector>
            <Timeline.Separator />
            <Timeline.Indicator bgColor={"brand"}>
                <LuHandshake />
            </Timeline.Indicator>
            </Timeline.Connector>
            <Timeline.Content>
            <Timeline.Title color={"brand"} textStyle={"lg"}>{t('title_4')}</Timeline.Title>
            <Text textStyle="md">
                {t('description_4')}
            </Text>
            </Timeline.Content>
        </Timeline.Item>

        

        </Timeline.Root>
    )
}

export default BuyTimeline; 

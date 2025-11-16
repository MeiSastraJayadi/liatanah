import { Box, Button, Container, HStack, Image, Text } from "@chakra-ui/react";
import { Link } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import ThemeSwitch from "./theme-switch";

const Navbar = ({ locale } : {locale: string}) => {    

    setRequestLocale(locale)

    const t = useTranslations('Navbar');

    return (
        <Box 
            w={"100%"} 
            paddingY={6} 
            position={"fixed"} 
            zIndex={1}
        >
            <Container
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
            >
                <Image src={"/liatanah-wormarks.png"} w={100}/>
                <HStack gap={12} display={{base: "none", md:"flex"}}>
                    <Link href={'/'}>
                        <Text color={"brand"}>{t('home')}</Text>
                    </Link>
                    <Link href={'/'}>
                        <Text color={"brand"}>{t('list')}</Text>
                    </Link>
                    <Link href={'/'}>
                        <Text color={"brand"}>{t('blog')}</Text>
                    </Link>
                    <Link href={'/'}>
                        <Text color={"brand"}>{t('about')}</Text>
                    </Link>
                </HStack>
                <HStack>
                    <ThemeSwitch/>
                    <Button bg={"brand"} borderRadius={"lg"}>
                        Subscribe
                    </Button>
                </HStack>
            </Container>
        </Box>
    )
}

export default Navbar;  
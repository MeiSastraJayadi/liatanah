import {use} from 'react';
import {setRequestLocale} from 'next-intl/server';
import {useTranslations} from 'next-intl';
import { Box, Button, Container, Flex, Heading, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { Link } from '@/i18n/navigation';
import { RiArrowRightLine } from 'react-icons/ri';
import { LuBookOpenText, LuContact, LuHandshake } from 'react-icons/lu';
import LandBox, { LandBoxProps } from '@/components/widgets/land-box';
import BuyTimeline from '@/components/widgets/timeline';

interface Params {
    params : {
        locale : string
    }
}


export default function IndexPage({params} : {params: Promise<{locale: string}>}) {
  
  const {locale} = use(params);
  // Enable static rendering
  setRequestLocale(locale);
 
  // Once the request locale is set, you
  // can call hooks from `next-intl`
  const t = useTranslations('HomePage');

  const sampleData : LandBoxProps[] = [
    {
      imageSrc: '/lhar-capili-jeAVIWQWzxE-unsplash.jpg', 
      href: '/',
      title: 'Test Tanah', 
      location: 'Sibang Kaja, Badung, Bali, Indonesia', 
      width: 24
    },
    {
      imageSrc: '/lhar-capili-jeAVIWQWzxE-unsplash.jpg', 
      href: '/',
      title: 'Test Tanah', 
      location: 'Sibang Kaja, Badung, Bali, Indonesia', 
      width: 24
    },
    {
      imageSrc: '/lhar-capili-jeAVIWQWzxE-unsplash.jpg', 
      href: '/',
      title: 'Test Tanah', 
      location: 'Sibang Kaja, Badung, Bali, Indonesia', 
      width: 24
    },
    {
      imageSrc: '/lhar-capili-jeAVIWQWzxE-unsplash.jpg', 
      href: '/',
      title: 'Test Tanah', 
      location: 'Sibang Kaja, Badung, Bali, Indonesia', 
      width: 24
    },
  ]

  return (
    <>
      <Box w={"100%"} 
        h={"100vh"} 
        bgSize={"cover"} 
        bgPos={"center"} 
        bgRepeat={"no-repeat"} 
        position={"relative"}
        bgImage={"url('mariana-proenca-1htVFKSt26c-unsplash.jpg')"}
      >
          <Box position={"absolute"} inset={"0"} bgGradient={"to-b"} gradientFrom={"gradient"} gradientTo={"bg"}>
            <Container height={"100%"} display={"flex"} flexDirection={"column"} alignItems={"start"} justifyContent={"center"} paddingTop={24}>
              <Heading width={{sm: "100%", md: "60%"}} size={"6xl"} color={"brand"}>{t('title')}</Heading>
              <Text width={{sm: "100%", md: "60%"}} fontSize={"lg"} paddingTop={8}>
                {t('top_description')}
              </Text>
              <Link href={"/"}>
                <Button bg={"brand"} borderRadius={"lg"} fontSize={"lg"} marginTop={12} p={6}>
                  {t('top_button')} <RiArrowRightLine/>
                </Button>
              </Link>
            </Container>
          </Box>
      </Box>
      <Container paddingBottom={12} display={"flex"} alignItems={"start"} justifyContent={"center"}>
        <VStack align={"start"} width={"60%"} paddingRight={"10%"}>
          <Heading marginBottom={5} color={"brand"} fontSize={"2xl"}>{t('features')}</Heading>
          <Box paddingTop={5}>
            <Heading color={"brand"}>
              <HStack>
                <LuBookOpenText/> {t('feature_title_1')}
              </HStack>
            </Heading>
            <Text>
              {t('feature_desc_1')}
            </Text>
          </Box>
          <Box paddingTop={5}>
            <Heading color={"brand"}>
              <HStack>
                <LuHandshake/> {t('feature_title_2')}
              </HStack>
            </Heading>
            <Text>
              {t('feature_desc_2')}
            </Text>
          </Box>
          <Box paddingTop={5}>
            <Heading color={"brand"}>
              <HStack>
                <LuContact/> {t('feature_title_3')}
              </HStack>
            </Heading>
            <Text>
              {t('feature_desc_3')}
            </Text>
          </Box>
        </VStack>
        <Image 
          width={"40%"}
          src={"/lhar-capili-jeAVIWQWzxE-unsplash.jpg"}
        />
      </Container>
      <Container paddingY={12}>
        <Heading color="brand" fontSize={"3xl"} width={"100%"} textAlign={"center"} marginBottom={8}>
          {t('category_title_section')}
        </Heading>

        <Heading position="relative"
          _after={{
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "60px",
            height: "4px",
            bg: "brand",
            borderRadius: "full",
          }}
          pb={2}
        >
          {t('category_title_1')}
        </Heading>
        <Flex gridGap={6} paddingY={8}>
          {
            sampleData.map((value : LandBoxProps, index: number) => {
              return (
                <LandBox 
                  key={`landbox-${index}`}
                  imageSrc={value.imageSrc} 
                  href={value.href} 
                  title={value.title} location={value.location} width={value.width}/>
              )
            })
          }
        </Flex>


        <Heading position="relative"
          _after={{
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "60px",
            height: "4px",
            bg: "brand",
            borderRadius: "full",
          }}
          pb={2}
        >
          {t('category_title_2')}
        </Heading>
        <Flex gridGap={6} paddingY={8}>
          {
            sampleData.map((value : LandBoxProps, index: number) => {
              return (
                <LandBox 
                  key={`landbox-${index}`}
                  imageSrc={value.imageSrc} 
                  href={value.href} 
                  title={value.title} location={value.location} width={value.width}/>
              )
            })
          }
        </Flex>

        <Heading position="relative"
          _after={{
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "60px",
            height: "4px",
            bg: "brand",
            borderRadius: "full",
          }}
          pb={2}
        >
          {t('category_title_3')}
        </Heading>
        <Flex gridGap={6} paddingY={8}>
          {
            sampleData.map((value : LandBoxProps, index: number) => {
              return (
                <LandBox 
                  key={`landbox-${index}`}
                  imageSrc={value.imageSrc} 
                  href={value.href} 
                  title={value.title} location={value.location} width={value.width}/>
              )
            })
          }
        </Flex>
      </Container>
      <Container paddingY={12} display={'flex'} justifyContent={"center"} alignItems={"center"}>
        <VStack align={"start"} width={"50%"} paddingRight={24}>
          <Heading color={"brand"} size={"4xl"}>{t('process_title')}</Heading>
          <Text marginTop={8} fontSize={"xl"}>{t('description_process')}</Text>
        </VStack>
        <BuyTimeline/>
      </Container>
      <Container paddingY={24} display={'flex'} flexDirection={"column"} justifyContent={"center"} alignItems={'center'}>
        <Heading size={"4xl"} color={"brand"}>{t('title_end')}</Heading>
        <Text marginTop={8} width={"80%"} textAlign={"center"} fontSize={"lg"}>{t('description_end')}</Text>
      </Container>
    </>
  )
}
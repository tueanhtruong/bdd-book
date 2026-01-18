'use client';

import { Config, UserProfile, useUser } from '@/modules';
import {
  BDDBookProvider,
  FileEditorSection,
  FileExplorer,
} from '@/modules/BDDBook';
import { Box, Container, Flex, Heading, Stack, Text } from '@chakra-ui/react';
import Head from 'next/head';
import { FiBook } from 'react-icons/fi';

export default function Home() {
  const { data: user } = useUser();
  const hasProfile = !!user;

  return (
    <>
      <Head>
        <title>BDD Book – Behavior-Driven Development Test Editor</title>
        <meta
          name="description"
          content="Write, edit, and manage BDD test scenarios with our comprehensive Gherkin editor. Templates, syntax highlighting, and auto-completion included."
        />
        <meta
          name="keywords"
          content="BDD, Behavior-Driven Development, Gherkin, test scenarios, Cucumber, testing, test automation, feature files"
        />
        <meta
          property="og:title"
          content="BDD Book – Behavior-Driven Development Test Editor"
        />
        <meta
          property="og:description"
          content="Professional BDD editor with templates, syntax highlighting, and Gherkin support. Perfect for writing test scenarios."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="BDD Book – Behavior-Driven Development Test Editor"
        />
        <meta
          name="twitter:description"
          content="Professional BDD editor with templates, syntax highlighting, and Gherkin support."
        />
      </Head>
      <BDDBookProvider>
        <Container maxW="full" py={8} px={6}>
          <Stack gap={6}>
            {/* Header */}
            <Flex gap={4} alignItems="center" justify={'space-between'}>
              <Box>
                <Heading
                  as="h1"
                  size="2xl"
                  mb={2}
                  display="flex"
                  alignItems="center"
                  gap={3}
                >
                  <FiBook style={{ fontSize: '1.5em' }} />
                  BDD Book
                </Heading>
                <Text fontSize="lg" color="gray.600">
                  Your comprehensive Behavior-Driven Development test case
                  editor
                </Text>
              </Box>
              <Box>
                <UserProfile />
              </Box>
            </Flex>

            {/* Show CTA if user hasn't created profile */}
            {!hasProfile ? (
              <Box
                borderWidth={2}
                borderColor="blue.200"
                borderRadius="xl"
                p={12}
                textAlign="center"
                bg="blue.50"
                boxShadow="lg"
                w={'fit-content'}
                mx="auto"
                my={8}
              >
                <Stack gap={4} alignItems="center" maxW="600px" mx="auto">
                  <Heading size="xl" color="blue.900">
                    Welcome to BDD Book!
                  </Heading>
                  <Text fontSize="lg" color="gray.700">
                    Get started by creating your profile. Once you're set up,
                    you'll have access to all the powerful BDD testing features
                    and templates.
                  </Text>
                  <Box mt={4}>
                    <UserProfile customDisplayText="Create Your Profile to Get Started →" />
                  </Box>
                  <Box
                    mt={6}
                    pt={6}
                    borderTopWidth={1}
                    borderColor="blue.200"
                    width="full"
                  >
                    <Text fontSize="sm" color="gray.600" fontWeight="medium">
                      What you'll get:
                    </Text>
                    <Stack gap={2} mt={3} textAlign="left">
                      <Text fontSize="sm" color="gray.700">
                        ✓ Access to BDD templates (API, E2E, Data Tables, and
                        more)
                      </Text>
                      <Text fontSize="sm" color="gray.700">
                        ✓ Create and manage your own test cases
                      </Text>
                      <Text fontSize="sm" color="gray.700">
                        ✓ Syntax highlighting and auto-completion
                      </Text>
                      <Text fontSize="sm" color="gray.700">
                        ✓ Organize files in folders
                      </Text>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            ) : undefined}

            {/* Main Content - Only show if user has profile */}
            {hasProfile ? (
              <Flex gap={4} alignItems="flex-start">
                {/* Main Content Area */}
                <Box flex={1}>
                  <Stack gap={4}>
                    <FileEditorSection />
                  </Stack>
                </Box>

                {/* Explorer Sidebar (Right Side) */}
                <FileExplorer />
              </Flex>
            ) : undefined}
          </Stack>
        </Container>
        <Config />
      </BDDBookProvider>
    </>
  );
}

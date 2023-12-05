import { Button, Container, Grid, Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import React from "react";
import {
  femaleDoc,
  healthImg,
  needHelp,
  selectPlan,
} from "../../../constants/images";
import CustomerCard from "../components/CustomerCard";
import Faqs from "../components/Faqs";
import PriceCard from "../components/PriceCard";

const HomePage = () => {
  return (
    <>
      <Container
        maxWidth={false}
        sx={{
          background: "linear-gradient(35deg,#ce3c60,rgb(231 255 253) 40%)",
        }}
      >
        <Grid
          container
          maxWidth="xl"
          spacing={1}
          sx={{
            margin: "auto",
          }}
        >
          <Grid item xs={12} md={7}>
            <img
              src={healthImg}
              alt="health"
              style={{
                width: "100%",
                maxWidth: "785px",
                height: "auto",
              }}
            />
          </Grid>
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                marginTop: "3rem",
              }}
            >
              <Typography
                sx={{
                  fontSize: "40px",
                  fontWeight: "bold",
                  lineHeight: "40px",
                  marginBottom: "1rem",
                }}
              >
                Software for people <br /> who care
              </Typography>
              <Typography
                sx={{
                  fontWeight: "bold",
                  marginBottom: "1rem",
                }}
              >
                Tabebek is practice management software for clinics and allied
                health
                <br /> practitioners.
              </Typography>
              <Typography
                sx={{
                  fontSize: "18px",
                  width: "30rem",
                  marginBottom: "1rem",
                }}
              >
                In addition to all the tools you need to manage your practice,
                you can now enjoy the freedom of providing quality care online
                with Tabebek's telehealth features for video consultations.
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  width: "15rem",
                  height: "2.8rem",
                  fontSize: "1rem",
                  textTransform: "capitalize",
                }}
              >
                Learn more about tabebek
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Grid
        container
        spacing={4}
        maxWidth="lg"
        sx={{
          margin: "4rem auto",
        }}
      >
        <Grid
          item
          xs={12}
          sx={{
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "40px",
              fontWeight: "bold",
              lineHeight: "40px",
              marginBottom: "1rem",
            }}
          >
            Choose the plan that works for you
          </Typography>
          <Typography
            sx={{
              fontSize: "18px",
              marginBottom: "1rem",
            }}
          >
            All plans include a free, 30-day trial of the Plus plan. No credit
            card required. No contracts. Tax deductible. Change anytime.
          </Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <PriceCard />
        </Grid>
        <Grid item xs={12} md={4}>
          <PriceCard />
        </Grid>
        <Grid item xs={12} md={4}>
          <PriceCard />
        </Grid>
        <Grid item xs={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#F8F8F8",
            }}
          >
            <Box
              sx={{
                padding: "30px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "23px",
                  fontWeight: "bold",
                  marginBottom: "1rem",
                }}
              >
                Select my plan
              </Typography>
              <Typography
                sx={{
                  fontSize: "18px",
                  marginBottom: "1rem",
                }}
              >
                Manage your practice with additional features, team members, or
                clinicians.
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  width: "15rem",
                  height: "2.8rem",
                  fontSize: "1rem",
                  textTransform: "capitalize",
                }}
              >
                Select plan options
              </Button>
            </Box>
            <img
              src={selectPlan}
              alt="selectPlan"
              style={{
                width: "100%",
                maxWidth: "232px",
                height: "auto",
                paddingRight: "30px",
                paddingBottom: "0 !important",
              }}
            />
          </Box>
        </Grid>
      </Grid>

      <Container
        maxWidth={false}
        sx={{
          backgroundColor: "#b4eae5",
          paddingTop: "4rem",
          paddingBottom: "4rem",
        }}
      >
        <Box
          sx={{
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "35px",
              fontWeight: "600",
              marginBottom: "1rem",
            }}
          >
            See why our customers love us
          </Typography>
          <Typography
            sx={{
              fontSize: "18px",
              marginBottom: "1rem",
            }}
          >
            Over 160,000 clinicians use SimplePractice everyday to run their
            business
            <br />
            and have over 96% customer satisfaction.
          </Typography>
        </Box>
        <CustomerCard />
      </Container>

      <Grid container spacing={4} marginTop={5} marginBottom={5}>
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={needHelp}
            alt="health"
            style={{
              maxWidth: "785px",
              height: "auto",
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              marginTop: "3rem",
            }}
          >
            <Typography
              sx={{
                fontSize: "25px",
                fontWeight: "bold",
                lineHeight: "40px",
                marginBottom: "1rem",
              }}
            >
              Need help making the switch?
            </Typography>
            <Typography
              sx={{
                fontSize: "18px",
                width: "30rem",
                marginBottom: "1rem",
              }}
            >
              Our dedicated switching team is here to help practitioners like
              you successfully onboard and get familiar with SimplePractice.
            </Typography>
            <Button
              sx={{
                // width: "15rem",
                // height: "2.8rem",
                fontSize: "1rem",
                textTransform: "capitalize",
              }}
            >
              Learn more about switching
            </Button>
          </Box>
        </Grid>
      </Grid>

      <Grid
        container
        maxWidth="xl"
        spacing={1}
        sx={{
          margin: "8rem auto",
        }}
        marginTop={5}
        marginBottom={5}
      >
        <Grid
          item
          xs={12}
          sx={{
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "30px",
              fontWeight: "600",
              marginBottom: "1rem",
            }}
          >
            Commonly asked questions
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Faqs />
        </Grid>
      </Grid>
    </>
  );
};

export default HomePage;

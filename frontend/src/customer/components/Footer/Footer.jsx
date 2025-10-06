import React from "react";
import { Button, Grid, Typography, Link, Stack, Box } from "@mui/material";

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: "black", color: "white", mt: 5 }}>
      <Grid container spacing={40} sx={{ py: 6, px: 3 }} >
        {/* Column 1 */}
        <Grid item xs={12} sm={6} md={3}>
          <Stack spacing={1}>
            <Typography variant="h6">Company</Typography>
            <Button variant="text" color="inherit">About</Button>
            <Button variant="text" color="inherit">Blog</Button>
            <Button variant="text" color="inherit">Press</Button>
            <Button variant="text" color="inherit">Jobs</Button>
            <Button variant="text" color="inherit">Partners</Button>
          </Stack>
        </Grid>

        {/* Column 2 */}
        <Grid item xs={12} sm={6} md={3}>
          <Stack spacing={1}>
            <Typography variant="h6">Solutions</Typography>
            <Button variant="text" color="inherit">Marketing</Button>
            <Button variant="text" color="inherit">Analytics</Button>
            <Button variant="text" color="inherit">Commerce</Button>
            <Button variant="text" color="inherit">Insight</Button>
            <Button variant="text" color="inherit">Support</Button>
          </Stack>
        </Grid>

        {/* Column 3 */}
        <Grid item xs={12} sm={6} md={3}>
          <Stack spacing={1}>
            <Typography variant="h6">Documentation</Typography>
            <Button variant="text" color="inherit">Guide</Button>
            <Button variant="text" color="inherit">API Status</Button>
          </Stack>
        </Grid>

        {/* Column 4 */}
        <Grid item xs={12} sm={6} md={3}>
          <Stack spacing={1}>
            <Typography variant="h6">Legal</Typography>
            <Button variant="text" color="inherit">Claim</Button>
            <Button variant="text" color="inherit">Privacy</Button>
            <Button variant="text" color="inherit">Terms</Button>
          </Stack>
        </Grid>
      </Grid>

      {/* Last Grid = Bottom Center */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.2)", // thin top border
          py: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center", // center horizontally
          justifyContent: "center", // center vertically if needed
          textAlign: "center",
        }}
      >
        <Typography variant="body2">
          &copy; 2025 My Company. All rights reserved.
        </Typography>
        <Typography variant="body2">
          Icons made by{" "}
          <Link
            href="https://www.freepik.com"
            color="inherit"
            underline="always"
            target="_blank"
            rel="noopener noreferrer"
          >
            Freepik
          </Link>{" "}
          from{" "}
          <Link
            href="https://www.flaticon.com"
            color="inherit"
            underline="always"
            target="_blank"
            rel="noopener noreferrer"
          >
            Flaticon
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;

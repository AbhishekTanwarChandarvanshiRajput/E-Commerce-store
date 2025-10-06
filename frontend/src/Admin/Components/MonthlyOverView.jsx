import React from 'react'
import { AccountCircle, AttachMoney, MoreVert, SettingsCell, TrendingUp } from "@mui/icons-material"
import { Avatar, Box, Card, CardContent, CardHeader, Grid, IconButton, Typography } from '@mui/material'

const salesData = [
  {
    stats: '245K',
    title: "Sales",
    color: "#1976d2", // primary blue
    icon: <TrendingUp sx={{ fontSize: "1.75rem" }} />
  },
  {
    stats: '12.5K',
    title: "Customers",
    color: "#0288d1", // secondary blue
    icon: <AccountCircle sx={{ fontSize: "1.75rem" }} />
  },
  {
    stats: '1.45K',
    title: "Products",
    color: "#ed6c02", // warning orange
    icon: <SettingsCell sx={{ fontSize: "1.75rem" }} />
  },
  {
    stats: '88K',
    title: "Revenue",
    color: "#0288d1", // info cyan
    icon: <AttachMoney sx={{ fontSize: "1.75rem" }} />
  }
]

const renderStats = () => {
  return salesData.map((item, index) => (
    <Grid 
      item 
      xs={12}   // full width on mobile
      sm={6}    // 2 per row on tablets
      md={3}    // 4 per row on desktop
      key={index}
    >
      <Box sx={{ display: "flex", alignItems: "center", p: 1.5 }}>
        <Avatar
          variant='rounded'
          sx={{
            mr: 3,
            width: { xs: 52, md: 64 },  // smaller on mobile, bigger on desktop
            height: { xs: 52, md: 64 },
            boxShadow: 3,
            color: "white",
            bgcolor: item.color
          }}
        >
          {item.icon}
        </Avatar>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography variant='caption' sx={{ fontWeight: 500, color: "text.secondary" }}>
            {item.title}
          </Typography>
          <Typography variant='h6' sx={{ fontWeight: 700 }}>
            {item.stats}
          </Typography>
        </Box>
      </Box>
    </Grid>
  ))
}

const MonthlyOverView = () => {
  return (
   <Card
  sx={{
    borderRadius: 3,
    boxShadow: 6,
    background: "linear-gradient(135deg, #f9fafb 0%, #e3f2fd 100%)",
    width: "100%",
    maxWidth: 1200,    // wider card for desktop
    minHeight: 180,    // same height as Achievement card
    mx: "auto",
    p: 2
  }}
>
  <CardHeader
    title="Monthly Overview"
    action={
      <IconButton size='small'>
        <MoreVert />
      </IconButton>
    }
    subheader={
      <Typography variant='body2'>
        <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
          Total 48.5% growth
        </Box>{" "}
        this month
      </Typography>
    }
  />
  <CardContent sx={{ pt: 2 }}>
    <Grid container spacing={4}>
      {renderStats()}
    </Grid>
  </CardContent>
</Card>

  )
}

export default MonthlyOverView

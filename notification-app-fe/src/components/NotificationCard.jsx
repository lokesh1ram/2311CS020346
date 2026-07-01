import { Card, CardContent, Typography, Chip } from "@mui/material";

function NotificationCard({ notification }) {
  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {notification.title}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          {notification.message}
        </Typography>

        <Chip
          label={notification.type}
          color="primary"
          sx={{ mt: 2 }}
        />
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
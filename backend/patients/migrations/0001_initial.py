# Generated for the Health Prediction System.
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Patient",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("full_name", models.CharField(max_length=120)),
                ("date_of_birth", models.DateField()),
                ("email", models.EmailField(max_length=254, unique=True)),
                ("glucose", models.FloatField()),
                ("haemoglobin", models.FloatField()),
                ("cholesterol", models.FloatField()),
                ("remarks", models.CharField(blank=True, max_length=80)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
        migrations.AddIndex(
            model_name="patient",
            index=models.Index(fields=["full_name"], name="patients_pa_full_n_8d153b_idx"),
        ),
        migrations.AddIndex(
            model_name="patient",
            index=models.Index(fields=["email"], name="patients_pa_email_86ea55_idx"),
        ),
        migrations.AddIndex(
            model_name="patient",
            index=models.Index(fields=["remarks"], name="patients_pa_remarks_578d85_idx"),
        ),
    ]

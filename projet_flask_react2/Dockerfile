FROM python

WORKDIR /app/backend

COPY . /app/backend

RUN pip install -r requirement.txt

EXPOSE 5000

CMD ["python", "app.py"]
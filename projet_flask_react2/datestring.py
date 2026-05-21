import pandas as pd

def stringtodate(date_string):
    date_string = date_string.replace('*', '')
    if( not 'jamais' in date_string.lower() and not 'logged' in date_string.lower()):
        date_parts = date_string.split()
        print('---')
        print(date_string)
        mois = date_parts[1]
        jour = date_parts[2]
        annee = date_parts[5]
        mois_num = {
            "janv.": "01",
            "févr.": "02",
            "feb": "02",
            "mars": "03",
            "mar": "03",
            "avr.": "04",
            "apr.": "04",
            "mai": "05",
            "may": "05",
            "juin": "06",
            "jun": "06",
            "juil.": "07",
            "jul.": "07",
            "août": "08",
            "aug": "08",
            "sept.": "09",
            "sep.": "09",
            "oct.": "10",
            "nov.": "11",
            "déc.": "12",
            "dec.": "12"
        }
        for x in mois_num.keys():
            if (mois.lower() in x[:-1]) or (x[:-1] in mois.lower()):
                mois=x
        mois_formate = mois_num[mois]
        date_string = f"{jour}/{mois_formate}/{annee}"
        date_formatee=pd.to_datetime(date_string, dayfirst=True)
        return date_formatee
    return ''
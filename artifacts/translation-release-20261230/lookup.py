from inventory import *
auth()
params={'prefix':'microsites/','delimiter':'/','fields':'prefixes,nextPageToken','maxResults':1000}
while True:
 r=request(api,True,params=params);r.raise_for_status()
 data=r.json();print([k for k in data.get('prefixes',[]) if re.search('sam[ie]{1,3}r|sinha|sameer|rays',k,re.I)])
 if not data.get('nextPageToken'):break
 params['pageToken']=data['nextPageToken']


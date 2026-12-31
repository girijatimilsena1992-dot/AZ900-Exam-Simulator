const questionBank = [
  {
    q: "Which Azure service provides serverless computing?",
    o: [
      "Azure Virtual Machines",
      "Azure Container Instances",
      "Azure Functions",
      "Azure Storage"
    ],
    a: 2
  },
  {
    q: "Which Azure service is used to store certificates?",
    o: [
      "Azure Security Center",
      "Azure Storage Account",
      "Azure Key Vault",
      "Azure Information Protection"
    ],
    a: 2
  },
    {
    q: "Which cloud model includes on-premises and cloud resources?",
    o: [
      "Private cloud",
      "Public cloud",
      "Hybrid cloud",
      "Community cloud"
    ],
    a: 2
  },
  {
    q: "Which Azure service helps monitor Azure resources?",
    o: [
      "Azure Monitor",
      "Azure DNS",
      "Azure Files",
      "Azure Key Vault"
    ],
    a: 0
  },
  {
    q: "Which cloud service model provides virtual machines?",
    o: [
      "SaaS",
      "PaaS",
      "IaaS",
      "Serverless"
    ],
    a: 2
  },  {
    q: "When implementing a SaaS solution, what are you responsible for configuring?",
    o: [
      "High availability",
      "Scalability rules",
      "Installing the SaaS solution",
      "The SaaS solution"
    ],
    a: 3
  },
  {
    q: "Which feature ensures that Azure servers remain available if a data center fails?",
    o: [
      "Fault tolerance",
      "Elasticity",
      "Scalability",
      "Low latency"
    ],
    a: 0
  },
  {
    q: "An organization wants to decommission its data center. Which cloud model should it use?",
    o: [
      "Private cloud",
      "Hybrid cloud",
      "Public cloud",
      "Hyper-V host"
    ],
    a: 2
  },
  
  {
    q: "When planning to migrate a public website to Azure, you must plan to pay monthly usage costs. Is this statement correct?",
    o: [
      "No change is needed",
      "Deploy a VPN",
      "Pay to transfer all website data to Azure",
      "Reduce the number of connections to the website"
    ],
    a: 0
  },
  {
    q: "An Azure administrator plans to run a PowerShell script that creates Azure resources. The computer runs Linux and has Azure CLI tools installed. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "An Azure administrator plans to run a PowerShell script that creates Azure resources. The computer runs Chrome OS and uses Azure Cloud Shell. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "An Azure administrator plans to run a PowerShell script that creates Azure resources. The computer runs macOS and has PowerShell Core 6.0 installed. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "You have an Azure environment with 10 virtual networks and 100 virtual machines. You need to limit inbound traffic to all Azure virtual networks. What should you create?",
    o: [
      "One network security group (ASG)",
      "10 virtual network gateways",
      "10 Azure ExpressRoute circuits",
      "One Azure Firewall"
    ],
    a: 3
  },
  {
    q: "You plan to map a network drive from several Windows 10 computers to Azure Storage. What should you create?",
    o: [
      "An Azure SQL database",
      "A virtual machine data disk",
      "A Files service in a storage account",
      "A Blobs service in a storage account"
    ],
    a: 2
   },
  {
    q: "Which Azure service should you use to correlate events from multiple resources into a centralized repository?",
    o: ["Azure Event Hubs", "Azure Analysis Services", "Azure Monitor", "Azure Log Analytics"],
    a: 3
  },
  {
    q: "You need to ensure that VM1 is accessible from the Internet over HTTP. You modify a DDoS protection plan. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "You need to ensure that VM1 is accessible from the Internet over HTTP. You modify an Azure Firewall. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "You need to ensure that VM1 is accessible from the Internet over HTTP. You modify an Azure Traffic Manager profile. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "Which Azure service should you use when users connect from an anonymous IP address and must be prompted to change their password?",
    o: ["Azure AD Connect Health", "Azure AD Privileged Identity Management", "Azure Advanced Threat Protection", "Azure AD Identity Protection"],
    a: 3
  },
  {
    q: "Which Azure solution can limit the types of connections from web servers to database servers?",
    o: ["Network security groups (NSGs)", "Azure Service Bus", "A local network gateway", "A route filter"],
    a: 0
  },
  {
    q: "To what should an application connect to retrieve security tokens?",
    o: ["An Azure Storage account", "Azure Active Directory", "A certificate store", "Azure Key Vault"],
    a: 1
  },
  {
    q: "Which Azure service provides compliance management for Azure resources across multiple subscriptions?",
    o: ["Resource groups", "Management groups", "Azure policies", "Azure App Service plans"],
    a: 2
  },
  {
    q: "Your company plans to migrate its on-premises resources to Azure. How can you minimize the impact on users?",
    o: ["Implement Azure MFA", "Sync all Active Directory accounts to Azure AD", "Ask all users to change passwords", "Create guest accounts for each user"],
    a: 1
  },
  {
    q: "A Basic Azure support plan is recommended when technical support engineers must be available by phone or email. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "A Standard Azure support plan is recommended when technical support engineers must be available by phone or email. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "A Premier Azure support plan is recommended when technical support engineers must be available by phone or email. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Which Azure support plan provides customer-specific architectural support such as design reviews?",
    o: ["Premier", "Developer", "Professional Direct", "Standard"],
    a: 0
  },
  {
    q: "According to the PDF, what is required to use Azure Cost Management?",
    o: ["A Dev/Test subscription", "Software Assurance", "An Enterprise Agreement (EA)", "A pay-as-you-go subscription"],
    a: 2
  },
  {
    q: "Your Azure trial account expired. What can you no longer do?",
    o: ["Create additional Azure AD user accounts", "Start an existing Azure virtual machine", "Access your data stored in Azure", "Access the Azure portal"],
    a: 1
  },
  {
    q: "You have several virtual machines in an Azure subscription. Can the virtual machines be moved to a new subscription?",
    o: ["No change is needed", "The virtual machines can be moved to the new subscription", "Only if they are in the same resource group", "Only if they run Windows Server 2016"],
    a: 1
  },
  {
    q: "Removing unused Azure Active Directory user accounts reduces Azure costs. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "Removing unused public IP addresses reduces Azure costs. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Removing unused Azure Active Directory groups reduces Azure costs. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  }, 
 
  {
    q: "You need to create a new Azure virtual machine from an Android laptop. You use the PowerApps portal. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "You need to create a new Azure virtual machine from an Android laptop. You use Bash in Azure Cloud Shell. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Azure policies provide a common platform for deploying objects to a cloud infrastructure and implementing consistency across the Azure environment.",
    o: [
      "No change is needed",
      "Resource groups provide",
      "Azure Resource Manager provides",
      "Management groups provide"
    ],
    a: 2
  },
  {
    q: "A team needs to deploy and remove 50 customized virtual machines each week. Which Azure service minimizes administrative effort?",
    o: [
      "Azure virtual machine scale sets",
      "Microsoft Managed Desktop",
      "Azure DevTest Labs",
      "Azure Reserved Virtual Machine Instances"
    ],
    a: 2
  },
  {
    q: "When delegating permissions to several Azure virtual machines simultaneously, the VMs must be deployed to the same Azure region.",
    o: [
      "No change is needed",
      "By using the same Azure Resource Manager template",
      "To the same resource group",
      "To the same availability zone"
    ],
    a: 2
  },
  {
    q: "What is the primary benefit of using a public cloud service for servers?",
    o: [
      "The public cloud is owned by the public, not a private corporation",
      "All public cloud resources can be freely accessed by everyone",
      "The public cloud is a crowd-sourcing solution",
      "The public cloud is shared by multiple corporations"
    ],
    a: 3
  },
  {
    q: "What should you use to evaluate whether your company's Azure environment meets regulatory requirements?",
    o: [
      "Compliance Manager from the Security Trust Portal",
      "The Advisor blade from Azure Policy",
      "The Knowledge Center website",
      "The Security Center blade from the Azure portal"
    ],
    a: 3
  },
  {
    q: "Which process verifies a user's credentials?",
    o: [
      "No change is needed",
      "Authentication",
      "Federation",
      "Ticketing"
    ],
    a: 1
  },
  {
    q: "Which Azure solution encrypts administrative credentials during automated server deployment?",
    o: [
      "Azure Key Vault",
      "Azure Multi-Factor Authentication",
      "Azure Security Center",
      "Azure Information Protection"
    ],
    a: 0
  },
  {
    q: "An Azure Policy does not allow virtual networks in a resource group. What happens to an existing virtual network in that group?",
    o: [
      "No change is needed",
      "It is moved automatically to another resource group",
      "It continues to function normally",
      "It becomes a read-only object"
    ],
    a: 2
  },
  {
    q: "What can Azure Information Protection encrypt?",
    o: [
      "An Azure Storage account",
      "Documents and email messages",
      "An Azure SQL database",
      "Network traffic"
    ],
    a: 1
  },
  {
    q: "If a resource group has a delete lock, what must happen before an administrator can delete it?",
    o: [
      "No change is needed",
      "The delete lock must be removed",
      "An Azure Policy must be modified",
      "An Azure tag must be added"
    ],
    a: 1
  },
  {
    q: "Administrators must only be allowed to create Azure resources in specified regions. What should you create?",
    o: [
      "A read-only lock",
      "A reservation",
      "An Azure Policy",
      "A management group"
    ],
    a: 2
  },
  {
    q: "A server named FinServer must be on a separate network segment from other servers. Which Azure solution should you recommend?",
    o: [
      "A separate resource group for FinServer",
      "A virtual network for FinServer and another virtual network for the other servers",
      "A VPN for FinServer and a virtual network gateway for each other server",
      "One resource group and a resource lock for FinServer"
    ],
    a: 1
  },
  {
    q: "What is guaranteed in an Azure Service Level Agreement (SLA) for virtual machines?",
    o: [
      "Uptime",
      "Feature availability",
      "Bandwidth",
      "Performance"
    ],
    a: 0
  },  {
    q: "An Azure service is available to all Azure customers when it is in public preview. Is this statement correct?",
    o: [
      "No change is needed",
      "Private preview",
      "Development",
      "An Enterprise Agreement (EA) subscription"
    ],
    a: 0
  },
  {
    q: "You deploy an Azure resource. The resource becomes unavailable for an extended period due to a service outage. What will Microsoft do?",
    o: [
      "No change is needed",
      "Automatically migrate the resource to another subscription",
      "Automatically credit your account",
      "Send you a coupon code"
    ],
    a: 2
  },
  {
    q: "Your company has 10 offices and needs billing reports showing Azure resource utilization for each office. Which Azure Resource Manager feature should you use?",
    o: [
      "Tags",
      "Templates",
      "Locks",
      "Policies"
    ],
    a: 0
  },
  {
    q: "You need to increase the Azure subscription quota for managed Microsoft SQL Server instances. What should you do?",
    o: [
      "Create a service health alert",
      "Upgrade your support plan",
      "Modify an Azure policy",
      "Create a new support request"
    ],
    a: 3
  },
  {
    q: "After creating a virtual machine, you need to allow connections from TCP port 8080. Which resource should you modify?",
    o: [
      "Network security group (NSG)",
      "Virtual network gateway",
      "Virtual network",
      "Route table"
    ],
    a: 0
  },
  {
    q: "Azure Germany can be used by which users?",
    o: [
      "Only legal residents of Germany",
      "Only enterprises registered in Germany",
      "Only enterprises purchasing Azure licenses from a German partner",
      "Any user or enterprise that requires its data to reside in Germany"
    ],
    a: 3
  },
  {
    q: "If a resource group named RG1 has a delete lock, what must happen before an administrator can delete RG1?",
    o: [
      "No change is needed",
      "The delete lock must be removed",
      "An Azure policy must be modified",
      "An Azure tag must be added"
    ],
    a: 1
  },
  {
    q: "Your company plans to migrate all on-premises data to Azure. You need to identify whether Azure complies with the company's regional requirements. What should you use?",
    o: [
      "The Knowledge Center",
      "Azure Marketplace",
      "The Azure portal",
      "The Trust Center"
    ],
    a: 3
  },  {
    q: "You need to configure an Azure solution that secures websites from attacks and generates reports containing details of attempted attacks. What should you include?",
    o: [
      "Azure Firewall",
      "Network security group (NSG)",
      "Azure Information Protection",
      "DDoS protection"
    ],
    a: 3
  },
  {
    q: "Which Azure service should you use to view service failure notifications that can affect the availability of a virtual machine?",
    o: [
      "Azure Service Fabric",
      "Azure Monitor",
      "Azure virtual machines",
      "Azure Advisor"
    ],
    a: 1
  },
  {
    q: "Which type of failure can an Azure availability zone protect against?",
    o: [
      "A physical server failure",
      "An Azure region failure",
      "A storage failure",
      "An Azure data center failure"
    ],
    a: 3
  },
  {
    q: "One of the benefits of Azure SQL Data Warehouse is that high availability is built into the platform. Is this statement correct?",
    o: [
      "No change is needed",
      "Automatic scaling",
      "Data compression",
      "Versioning"
    ],
    a: 0
  },
  {
    q: "To ensure that VM1 cannot connect to other virtual machines, VM1 must be deployed to a separate virtual network. Is this statement correct?",
    o: [
      "No change is needed",
      "Run a different operating system",
      "Be deployed to a separate resource group",
      "Have two network interfaces"
    ],
    a: 0
  },
  {
    q: "An Azure region contains one or more data centers that are connected by using a low-latency network. Is this statement correct?",
    o: [
      "No change is needed",
      "Is found in each country where Microsoft has an office",
      "Can be found in every country in Europe and the Americas only",
      "Contains data centers connected by a high-latency network"
    ],
    a: 0
  },
  {
    q: "You need to create a new Azure virtual machine from an Android laptop. You use PowerShell in Azure Cloud Shell. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Your migration plan requires only Platform as a Service (PaaS) solutions. You create an Azure App Service and Azure SQL databases. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Your migration plan requires only PaaS solutions. You create an Azure App Service and Azure virtual machines that have Microsoft SQL Server installed. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "Your migration plan requires only PaaS solutions. You create an Azure App Service and Azure Storage accounts. Does this meet the goal according to the PDF?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "An application has low usage during the first three weeks of each month and very high usage during the last week. Which Azure Cloud Services benefit supports cost management?",
    o: [
      "High availability",
      "High latency",
      "Elasticity",
      "Load balancing"
    ],
    a: 2
  },
  {
    q: "You have an on-premises network with 100 servers. You need additional resources while minimizing capital and operational expenditure. What should you recommend?",
    o: [
      "A complete migration to the public cloud",
      "An additional data center",
      "A private cloud",
      "A hybrid cloud"
    ],
    a: 3
  },
  {
    q: "You need to ensure that services running on Azure virtual machines remain available if a single data center fails. You deploy the VMs to two or more scale sets. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "You need to ensure that services running on Azure virtual machines remain available if a single data center fails. You deploy the VMs to two or more availability zones. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
 
{
  q: "Which Azure service provides recommendations for improving security, performance, and cost?",
  o: ["Azure Advisor", "Azure Monitor", "Azure Policy", "Azure DevOps"],
  a: 0
},
{
  q: "Which Azure service helps protect web applications from common web-based attacks?",
  o: ["Azure Bastion", "Azure Web Application Firewall", "Azure DNS", "Azure Files"],
  a: 1
},
{
  q: "Which Azure service provides a private connection between an on-premises network and Azure?",
  o: ["Azure VPN Gateway", "Azure Load Balancer", "Azure Traffic Manager", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service translates domain names into IP addresses?",
  o: ["Azure Firewall", "Azure DNS", "Azure Monitor", "Azure Key Vault"],
  a: 1
},
{
  q: "Which Azure service distributes incoming network traffic across multiple virtual machines?",
  o: ["Azure Load Balancer", "Azure Key Vault", "Azure Policy", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure service allows you to securely connect to a virtual machine through the Azure portal without a public IP address on the VM?",
  o: ["Azure Bastion", "Azure DNS", "Azure Storage", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure service is used to store and manage container images?",
  o: ["Azure Container Registry", "Azure Functions", "Azure App Service", "Azure Monitor"],
  a: 0
},
{
  q: "Which Azure service runs containers without managing virtual machines?",
  o: ["Azure Container Instances", "Azure Virtual Machines", "Azure Files", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service is designed to build, test, and deploy applications?",
  o: ["Azure DevOps", "Azure Policy", "Azure DNS", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure service provides a globally distributed database with low latency?",
  o: ["Azure Cosmos DB", "Azure Files", "Azure Queue Storage", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure storage service is designed to store unstructured data such as images and videos?",
  o: ["Azure Blob Storage", "Azure Queue Storage", "Azure Table Storage", "Azure Files"],
  a: 0
},
{
  q: "Which Azure storage service provides managed file shares?",
  o: ["Azure Files", "Azure Blob Storage", "Azure Queue Storage", "Azure Table Storage"],
  a: 0
},
{
  q: "Which Azure storage service is used to store messages for asynchronous processing?",
  o: ["Azure Queue Storage", "Azure Files", "Azure Blob Storage", "Azure Disk Storage"],
  a: 0
},
{
  q: "Which Azure storage service provides non-relational structured data storage using key attributes?",
  o: ["Azure Table Storage", "Azure Files", "Azure Blob Storage", "Azure Disk Storage"],
  a: 0
},
{
  q: "Which Azure service helps protect data by creating backup copies?",
  o: ["Azure Backup", "Azure Monitor", "Azure DNS", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure service provides disaster recovery for virtual machines?",
  o: ["Azure Site Recovery", "Azure Key Vault", "Azure Policy", "Azure Firewall"],
  a: 0
},
{
  q: "Which Azure service helps manage secrets, keys, and certificates?",
  o: ["Azure Key Vault", "Azure Monitor", "Azure Advisor", "Azure Files"],
  a: 0
},
{
  q: "Which Microsoft Entra ID feature requires users to provide more than one form of verification?",
  o: ["Multi-Factor Authentication", "Single sign-on", "Conditional Access", "Password reset"],
  a: 0
},
{
  q: "Which Microsoft Entra ID feature allows users to access multiple applications with one sign-in?",
  o: ["Single sign-on", "Multi-Factor Authentication", "Azure Policy", "Resource locks"],
  a: 0
},
{
  q: "Which Azure service helps enforce organizational rules across resources?",
  o: ["Azure Policy", "Azure DNS", "Azure Files", "Azure Functions"],
  a: 0
},
{
  q: "Which Azure feature prevents accidental deletion or modification of resources?",
  o: ["Resource locks", "Tags", "Availability zones", "Load balancers"],
  a: 0
},
{
  q: "Which Azure feature organizes resources using name-value pairs?",
  o: ["Tags", "Locks", "Regions", "Availability sets"],
  a: 0
},
{
  q: "Which Azure service provides information about planned maintenance and service incidents?",
  o: ["Azure Service Health", "Azure Key Vault", "Azure DNS", "Azure DevOps"],
  a: 0
},
{
  q: "Which Azure service collects and analyzes telemetry from applications?",
  o: ["Azure Application Insights", "Azure Files", "Azure Policy", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service provides serverless event-driven code execution?",
  o: ["Azure Functions", "Azure Virtual Machines", "Azure Files", "Azure Firewall"],
  a: 0
},
{
  q: "Which Azure service hosts web applications without requiring you to manage the underlying infrastructure?",
  o: ["Azure App Service", "Azure Virtual Machines", "Azure Disk Storage", "Azure VPN Gateway"],
  a: 0
},
{
  q: "Which cloud deployment model uses resources dedicated to a single organization?",
  o: ["Private cloud", "Public cloud", "Hybrid cloud", "Community cloud"],
  a: 0
},
{
  q: "Which cloud model combines public cloud services with private cloud or on-premises infrastructure?",
  o: ["Hybrid cloud", "Public cloud", "Private cloud", "Community cloud"],
  a: 0
},
{
  q: "Which expenditure model involves purchasing physical servers and infrastructure in advance?",
  o: ["Capital expenditure (CapEx)", "Operational expenditure (OpEx)", "Elastic expenditure", "Variable expenditure"],
  a: 0
},
{
  q: "Which Azure tool estimates the cost of Azure products and services before deployment?",
  o: ["Azure Pricing Calculator", "Azure Advisor", "Azure Monitor", "Azure Service Health"],
  a: 0
 },
  {
    q: "What should a desktop application use to interact with Azure and manage resources?",
    o: ["Azure Command-Line Interface (CLI)", "APIs", "Azure Resource Manager (ARM) templates", "Azure Cloud Shell"],
    a: 1
  },
  {
    q: "Your company has 10 departments. Each department needs a different payment option for Azure services. What should you create for each department?",
    o: ["A subscription", "A container instance", "A resource group", "A reservation"],
    a: 0
  },
  {
    q: "Azure Key Vault is used to store secrets for Azure Active Directory user accounts. What should replace Azure Active Directory?",
    o: ["Personally Identifiable Information (PII)", "Server applications", "Azure AD administrative accounts", "No change is needed"],
    a: 1
  },
  {
    q: "To which type of cloud service should you migrate when using a lift-and-shift migration?",
    o: ["Software as a Service (SaaS)", "Platform as a Service (PaaS)", "Infrastructure as a Service (IaaS)"],
    a: 2
  },
  {
    q: "Your company has an Azure subscription with resources in several regions. You need to ensure administrators can only create resources in those regions. What should you use?",
    o: ["A management group", "An Azure Policy", "A reservation", "A read-only lock"],
    a: 1
  },
  {
    q: "You have an Azure Storage account named storage1. You need to ensure containers can be created in, but not deleted from, storage1. What should you do?",
    o: ["Create a delete lock for storage1", "Enable blob soft delete", "Create a ReadOnly lock for storage1", "Enable container soft delete"],
    a: 0
  },
{
  type: "multi",
  q: "Which two services are PaaS?",
  o: [
    "Azure App Service",
    "Azure Virtual Machines",
    "Azure SQL Database",
    "Physical Server"
  ],
  a: [0, 2]
},
{
  type: "hotspot",
  q: "Match each requirement with the correct Azure service.",
  items: [
    "Run code without managing servers",
    "Store passwords and secrets securely"
  ],
  o: [
    "Azure Functions",
    "Azure Key Vault",
    "Azure Virtual Machines",
    "Azure Storage"
  ],
  a: [0, 1]
},
{
  type: "drag",
  q: "Match each requirement with the correct Azure service.",
  items: [
    "Run code without managing servers",
    "Store secrets securely",
    "Host web applications"
  ],
  o: [
    "Azure Functions",
    "Azure Key Vault",
    "Azure App Service"
  ],
  a: [0, 1, 2]
},
{
  q: "Which Azure service provides a globally distributed database?",
  o: ["Azure SQL Database", "Azure Cosmos DB", "Azure Files", "Azure Blob Storage"],
  a: 1
},
{
  q: "Which Azure service provides virtual networking?",
  o: ["Azure Virtual Network", "Azure Functions", "Azure Monitor", "Azure Key Vault"],
  a: 0
},
{
  q: "Which Azure service helps protect against DDoS attacks?",
  o: ["Azure DDoS Protection", "Azure Cost Management", "Azure Advisor", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure service is used to manage and deploy Kubernetes clusters?",
  o: ["Azure Functions", "Azure Kubernetes Service", "Azure App Service", "Azure Logic Apps"],
  a: 1
},
{
  q: "Which Azure service provides recommendations for improving Azure resources?",
  o: ["Azure Advisor", "Azure Firewall", "Azure DNS", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service monitors application performance?",
  o: ["Azure Application Insights", "Azure Key Vault", "Azure Policy", "Azure Files"],
  a: 0
},
{
  q: "Which Azure service provides centralized identity management?",
  o: ["Microsoft Entra ID", "Azure Storage", "Azure Monitor", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure service helps enforce organizational standards?",
  o: ["Azure Policy", "Azure Functions", "Azure DNS", "Azure Virtual Machines"],
  a: 0
},
{
  q: "Which Azure service provides protection for web applications against common attacks?",
  o: ["Web Application Firewall (WAF)", "Azure Files", "Azure Advisor", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure storage service is best for storing unstructured object data?",
  o: ["Azure Blob Storage", "Azure Queue Storage", "Azure Disk Storage", "Azure Table Storage"],
  a: 0
},
{
  q: "Which Azure service provides managed relational database services?",
  o: ["Azure SQL Database", "Azure Blob Storage", "Azure Virtual Network", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service can automate workflows between applications?",
  o: ["Azure Logic Apps", "Azure Bastion", "Azure Firewall", "Azure Load Balancer"],
  a: 0
},
{
  q: "Which Azure service distributes incoming network traffic across virtual machines?",
  o: ["Azure Load Balancer", "Azure Key Vault", "Azure Policy", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure service provides secure access to virtual machines through a browser?",
  o: ["Azure Bastion", "Azure DNS", "Azure Files", "Azure Monitor"],
  a: 0
},
{
  q: "Which Azure service is used to create and manage private DNS zones?",
  o: ["Azure DNS", "Azure Firewall", "Azure Backup", "Azure Functions"],
  a: 0
},
{
  q: "Which Azure service helps estimate the cost of Azure resources before deployment?",
  o: ["Azure Pricing Calculator", "Azure Monitor", "Azure Advisor", "Azure Policy"],
  a: 0
},
{
  q: "Which Azure service helps analyze and manage cloud spending?",
  o: ["Microsoft Cost Management", "Azure Key Vault", "Azure Kubernetes Service", "Azure Bastion"],
  a: 0
},
{
  q: "What is an Azure Resource Group?",
  o: [
    "A logical container for Azure resources",
    "A physical data center",
    "A type of virtual machine",
    "A network security device"
  ],
  a: 0
},
{
  q: "Which cloud deployment model combines public cloud and private cloud?",
  o: ["Hybrid cloud", "Public cloud", "Private cloud", "Community cloud"],
  a: 0
},
{
  q: "Which Azure service provides centralized logging and security analysis?",
  o: ["Microsoft Sentinel", "Azure Files", "Azure DNS", "Azure App Service"],
  a: 0
},


{
  q: "Which Azure service provides a dedicated private connection to Azure without using the public Internet?",
  o: ["Azure ExpressRoute", "Azure VPN Gateway", "Azure DNS", "Azure Load Balancer"],
  a: 0
},
{
  q: "Which Azure service protects against network-level DDoS attacks?",
  o: ["Azure DDoS Protection", "Azure Advisor", "Azure Backup", "Azure Monitor"],
  a: 0
},
{
  q: "Which Azure service allows you to manage access to Azure resources using roles?",
  o: ["Azure RBAC", "Azure DNS", "Azure Files", "Azure Functions"],
  a: 0
},
{
  q: "What is the purpose of an Azure availability set?",
  o: [
    "To protect VMs from hardware failures within a data center",
    "To reduce storage costs",
    "To manage user identities",
    "To encrypt network traffic"
  ],
  a: 0
},
{
  q: "Which Azure service provides a platform for hosting APIs?",
  o: ["Azure API Management", "Azure Backup", "Azure Policy", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service helps automate infrastructure deployment using templates?",
  o: ["Azure Resource Manager (ARM)", "Azure Monitor", "Azure Advisor", "Azure Firewall"],
  a: 0
},
{
  q: "Which Azure service provides a message broker for enterprise applications?",
  o: ["Azure Service Bus", "Azure Blob Storage", "Azure DNS", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service provides event routing between applications?",
  o: ["Azure Event Grid", "Azure Files", "Azure Key Vault", "Azure Backup"],
  a: 0
},
{
  q: "Which Azure service provides a managed Redis-compatible cache?",
  o: ["Azure Managed Redis", "Azure Monitor", "Azure Policy", "Azure VPN Gateway"],
  a: 0
},
{
  q: "Which Azure service allows you to run SQL Server in a virtual machine?",
  o: ["Azure Virtual Machines", "Azure Functions", "Azure Logic Apps", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service provides managed Kubernetes?",
  o: ["Azure Kubernetes Service (AKS)", "Azure Container Registry", "Azure Files", "Azure Monitor"],
  a: 0
},
{
  q: "Which Azure service stores and manages encryption keys?",
  o: ["Azure Key Vault", "Azure Advisor", "Azure DNS", "Azure Load Balancer"],
  a: 0
},
{
  q: "Which Azure feature helps ensure that resources are deployed consistently?",
  o: ["ARM templates", "Resource locks", "Azure DNS", "Azure Files"],
  a: 0
},
{
  q: "Which Azure service provides centralized security monitoring and threat detection?",
  o: ["Microsoft Defender for Cloud", "Azure Files", "Azure DNS", "Azure App Service"],
  a: 0
},
{
  q: "Which Azure service provides identity governance and privileged access management?",
  o: ["Microsoft Entra ID", "Azure Blob Storage", "Azure Monitor", "Azure Firewall"],
  a: 0
},
{
  q: "Which cloud service model gives customers control over the operating system and applications?",
  o: ["IaaS", "PaaS", "SaaS", "FaaS"],
  a: 0
},
{
  q: "Which cloud service model provides a managed platform for application development?",
  o: ["PaaS", "IaaS", "SaaS", "On-premises"],
  a: 0
},
{
  q: "Which cloud service model provides ready-to-use software over the Internet?",
  o: ["SaaS", "IaaS", "PaaS", "Private cloud"],
  a: 0
},
{
  q: "What does scalability mean in cloud computing?",
  o: [
    "Increasing or decreasing resources to meet demand",
    "Encrypting all stored data",
    "Creating user accounts",
    "Moving data between regions"
  ],
  a: 0
},
{
  q: "What does high availability help ensure?",
  o: [
    "Services remain accessible with minimal downtime",
    "Resources are always free",
    "Users never need passwords",
    "Data is never backed up"
  ],
  a: 0
},
{
  q: "Which Azure service provides recommendations to improve Azure resources?",
  o: ["Azure Monitor", "Azure Advisor", "Azure Policy", "Azure Sentinel"],
  a: 1
},
{
  q: "Which Azure service protects against distributed denial-of-service attacks?",
  o: ["Azure Firewall", "Azure DDoS Protection", "Azure Bastion", "Azure VPN Gateway"],
  a: 1
},
{
  q: "Which Azure service is used to manage secrets, keys, and certificates?",
  o: ["Azure Key Vault", "Azure Storage", "Azure Monitor", "Azure Advisor"],
  a: 0
},
{
  q: "Which cloud model combines public and private cloud environments?",
  o: ["Public cloud", "Private cloud", "Hybrid cloud", "Community cloud"],
  a: 2
},
{
  q: "Which Azure service provides virtual machines?",
  o: ["Azure Functions", "Azure Virtual Machines", "Azure Logic Apps", "Azure DNS"],
  a: 1
},
{
  q: "Which Azure service provides serverless code execution?",
  o: ["Azure Functions", "Azure Virtual Network", "Azure Files", "Azure Firewall"],
  a: 0
},
{
  q: "Which Azure service is used for monitoring application performance?",
  o: ["Azure Application Insights", "Azure Policy", "Azure Key Vault", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service provides centralized identity management?",
  o: ["Microsoft Entra ID", "Azure Monitor", "Azure Storage", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure service helps enforce organizational standards?",
  o: ["Azure Policy", "Azure Bastion", "Azure Functions", "Azure CDN"],
  a: 0
},
{
  q: "Which Azure service provides private network connectivity between Azure resources?",
  o: ["Azure Virtual Network", "Azure DNS", "Azure Advisor", "Azure Cost Management"],
  a: 0
},
{
  q: "Which Azure storage service is designed for unstructured object data?",
  o: ["Azure Blob Storage", "Azure Queue Storage", "Azure Table Storage", "Azure Files"],
  a: 0
},
{
  q: "Which Azure service provides managed relational database services?",
  o: ["Azure SQL Database", "Azure Blob Storage", "Azure Queue Storage", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service can distribute incoming network traffic?",
  o: ["Azure Load Balancer", "Azure Key Vault", "Azure Policy", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure service provides secure RDP and SSH access to virtual machines?",
  o: ["Azure Bastion", "Azure DNS", "Azure Files", "Azure Monitor"],
  a: 0
},
{
  q: "Which Azure service translates domain names into IP addresses?",
  o: ["Azure DNS", "Azure Firewall", "Azure Advisor", "Azure Functions"],
  a: 0
},
{
  q: "Which Azure tool estimates the cost of Azure services?",
  o: ["Pricing Calculator", "Azure Monitor", "Azure Policy", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service helps analyze and manage cloud spending?",
  o: ["Microsoft Cost Management", "Azure Key Vault", "Azure DNS", "Azure Functions"],
  a: 0
},
{
  q: "What is an Azure Resource Group?",
  o: ["A logical container for resources", "A physical server", "A database engine", "A networking protocol"],
  a: 0
},
{
  q: "Which cloud benefit allows resources to increase or decrease based on demand?",
  o: ["Scalability", "Governance", "Compliance", "Encryption"],
  a: 0
},
{
  q: "Which cloud benefit means a service can continue operating during failures?",
  o: ["High availability", "Low latency", "Elasticity", "Governance"],
  a: 0
},
{
  q: "Which Azure service provides a dedicated private connection to Azure?",
  o: ["Azure ExpressRoute", "Azure DNS", "Azure Functions", "Azure Files"],
  a: 0
},
{
  q: "Which Azure service provides protection against malicious traffic at the network edge?",
  o: ["Azure DDoS Protection", "Azure Storage", "Azure Advisor", "Azure SQL"],
  a: 0
},
{
  q: "Which Azure feature controls what users can do with resources?",
  o: ["Azure RBAC", "Azure DNS", "Azure CDN", "Azure Monitor"],
  a: 0
},
{
  q: "Which feature helps protect virtual machines from hardware failures?",
  o: ["Availability Sets", "Resource Tags", "Azure DNS", "Azure Policy"],
  a: 0
},
{
  q: "Which Azure service manages APIs?",
  o: ["Azure API Management", "Azure Files", "Azure Bastion", "Azure Advisor"],
  a: 0
},
{
  q: "Which technology is used to deploy Azure resources using templates?",
  o: ["Azure Resource Manager", "Azure DNS", "Azure Monitor", "Azure Firewall"],
  a: 0
},
{
  q: "Which Azure service provides enterprise messaging between applications?",
  o: ["Azure Service Bus", "Azure Blob Storage", "Azure DNS", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service supports event-based application architecture?",
  o: ["Azure Event Grid", "Azure Files", "Azure Firewall", "Azure Policy"],
  a: 0
},
{
  q: "Which Azure service provides managed Kubernetes?",
  o: ["Azure Kubernetes Service", "Azure Functions", "Azure SQL Database", "Azure DNS"],
  a: 0
},
{
  q: "Which service helps protect cloud workloads from security threats?",
  o: ["Microsoft Defender for Cloud", "Azure DNS", "Azure Files", "Azure Advisor"],
  a: 0
},
{
  q: "Which cloud service model provides a complete application to users?",
  o: ["SaaS", "IaaS", "PaaS", "On-premises"],
  a: 0
},
{
  q: "Which cloud service model provides a platform for application development?",
  o: ["PaaS", "IaaS", "SaaS", "DaaS"],
  a: 0
},
{
  q: "Which cloud service model provides virtualized computing resources?",
  o: ["IaaS", "SaaS", "PaaS", "FaaS"],
  a: 0
},
{
  q: "Which Azure service provides content delivery closer to users?",
  o: ["Azure CDN", "Azure Key Vault", "Azure Policy", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service stores files accessible through SMB?",
  o: ["Azure Files", "Azure Queue Storage", "Azure DNS", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure storage service stores messages in queues?",
  o: ["Queue Storage", "Blob Storage", "File Storage", "Disk Storage"],
  a: 0
},
{
  q: "Which Azure service provides NoSQL key-value and document storage?",
  o: ["Azure Cosmos DB", "Azure SQL Database", "Azure Files", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service collects and analyzes resource logs?",
  o: ["Azure Monitor", "Azure Bastion", "Azure DNS", "Azure Key Vault"],
  a: 0
},
{
  q: "Which Azure feature allows resources to be grouped using metadata?",
  o: ["Tags", "Availability Zones", "Subnets", "Regions"],
  a: 0
},
{
  q: "Which Azure service helps automate workflows between applications?",
  o: ["Azure Logic Apps", "Azure Virtual Machines", "Azure DNS", "Azure Bastion"],
  a: 0
},
{
  q: "What is an Azure Region?",
  o: ["A geographical area containing Azure datacenters", "A user account", "A database", "A pricing plan"],
  a: 0
},
{
  q: "What is an Availability Zone?",
  o: ["A physically separate datacenter location within a region", "A billing account", "A resource group", "A virtual machine size"],
  a: 0
},
{
  q: "Which Azure service provides network security rules for virtual networks?",
  o: ["Network Security Groups", "Azure Advisor", "Azure Cost Management", "Azure Key Vault"],
  a: 0
},
{
  q: "Which Azure service provides a managed firewall?",
  o: ["Azure Firewall", "Azure Files", "Azure Functions", "Azure DNS"],
  a: 0
},
{
  q: "Which Azure service helps detect suspicious security activity?",
  o: ["Microsoft Sentinel", "Azure Storage", "Azure DNS", "Azure Advisor"],
  a: 0
},
{
  q: "Which Azure feature allows automatic adjustment of VM instances based on demand?",
  o: ["Virtual Machine Scale Sets", "Azure Key Vault", "Azure Policy", "Azure Files"],
  a: 0
},
{
  q: "Which Azure service provides a managed platform for web applications?",
  o: ["Azure App Service", "Azure Bastion", "Azure DNS", "Azure Firewall"],
  a: 0
},
{
  q: "Which Azure tool provides information about service outages?",
  o: ["Azure Service Health", "Azure Key Vault", "Azure Files", "Azure Functions"],
  a: 0
},
{
  q: "Which Azure service helps organize and govern subscriptions?",
  o: ["Management Groups", "Azure CDN", "Azure Blob Storage", "Azure Bastion"],
  a: 0
},
{
  q: "Which Azure service allows users to create and manage virtual networks?",
  o: ["Azure Virtual Network", "Azure Advisor", "Azure Monitor", "Azure Cost Management"],
  a: 0
},
];

